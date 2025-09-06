import { defineNuxtModule, resolvePath, createResolver } from '@nuxt/kit'
import { readFileSync, readdirSync, lstatSync, existsSync } from 'fs'
import { join, extname, basename } from 'path'
import { parse } from '@vue/compiler-sfc'
import * as babelParser from '@babel/parser'
import * as t from '@babel/types'

export interface ModuleOptions {
  /**
   * Enable/disable the module
   * @default true
   */
  enabled?: boolean
  
  /**
   * Directories to scan for components usage
   * @default ['pages', 'layouts', 'components']
   */
  scanDirs?: string[]
  
  /**
   * Show detailed output
   * @default false
   */
  verbose?: boolean
  
  /**
   * Include auto-imported components in output
   * @default true
   */
  showAutoImported?: boolean
  
  /**
   * Include registered components in output
   * @default false
   */
  showRegistered?: boolean
  
  /**
   * Include unknown components in output
   * @default true
   */
  showUnknown?: boolean
}

/**
 * Преобразует массив имён компонентов из PascalCase в массив,
 * содержащий оригинальное имя + его kebab-case версию.
 * Особые случаи (например, 'NuxtLink' → 'nuxt-link') обрабатываются корректно.
 */
function expandComponentNames(names: string[]): string[] {
  const result: string[] = []

  for (const name of names) {
    result.push(name) // PascalCase

    // Преобразуем в kebab-case
    const kebab = name
      .replace(/([a-z])([A-Z])/g, '$1-$2') // разделяем camel/Pascal
      .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2') // обработка AAB → a-ab
      .toLowerCase()

    result.push(kebab)
  }

  return result
}

// Список стандартных HTML тегов и Vue компонентов (можно расширить)
const HTML_TAGS = new Set([
  'div', 'span', 'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  'ul', 'ol', 'li', 'a', 'img', 'button', 'input', 'form',
  'header', 'footer', 'section', 'article', 'nav', 'aside',
  'strong', 'em', 'i', 'b', 'br', 'hr', 'label', 'select',
  'option', 'textarea', 'table', 'tr', 'td', 'th', 'thead',
  'tbody', 'tfoot', 'caption', 'small', 'pre', 'code',
  'main', 'svg', 'path', 'rect', 'd', 'g', 'text', 'use',
  'pattern', 'defs', 'line', 'circle', 'marker', 'clipPath',
  'mask', 'animate', 'animateMotion', 'animateTransform',
  'polygon', 'u', 'component' // Vue динамический компонент
])

function extractPropsFromDefineProps(node: t.CallExpression): string[] {
  const args = node.arguments

  // 1. defineProps(['prop1', 'prop2'])
  if (args.length === 1 && t.isArrayExpression(args[0])) {
    return args[0].elements
      .filter((el): el is t.StringLiteral => t.isStringLiteral(el))
      .map((el: t.StringLiteral) => el.value)
  }

  // 2. defineProps({ prop: String, value: [Number, String] })
  if (args.length === 1 && t.isObjectExpression(args[0])) {
    return args[0].properties
      .filter((prop): prop is t.ObjectProperty => t.isObjectProperty(prop))
      .map((prop: t.ObjectProperty) => {
        if (t.isIdentifier(prop.key)) {
          return prop.key.name
        } else if (t.isStringLiteral(prop.key)) {
          return prop.key.value
        }
        return null
      })
      .filter((name): name is string => name !== null)
  }

  // 3. defineProps<{ prop: string }>() — TS тип
  if (node.typeParameters && node.typeParameters.params.length > 0) {
    const typeParam = node.typeParameters.params[0]
    if (t.isTSTypeLiteral(typeParam)) {
      return typeParam.members
        .filter((m): m is t.TSPropertySignature => t.isTSPropertySignature(m))
        .map((m: t.TSPropertySignature) => {
          if (t.isIdentifier(m.key)) return m.key.name
          if (t.isStringLiteral(m.key)) return m.key.value
          return null
        })
        .filter((name): name is string => name !== null)
    }
  }

  return []
}

/**
 * Извлекает имена всех импортированных идентификаторов из кода <script setup>
 */
function findImportedIdentifiers(scriptContent: string, isScriptSetup?: boolean): string[] {
  if (!scriptContent?.trim()) return []

  try {
    const ast = babelParser.parse(scriptContent, {
      sourceType: 'module',
      plugins: ['typescript', 'decorators-legacy']
    })

		let isCompositionApi = false
    const identifiers: string[] = []
		const registeredComponents: string[] = []
		


    for (const node of ast.program.body) {
      if (node.type === 'ImportDeclaration') {
        for (const specifier of node.specifiers) {
          if (specifier.type === 'ImportSpecifier') {
            identifiers.push(specifier.local.name)
          } else if (specifier.type === 'ImportDefaultSpecifier') {
            identifiers.push(specifier.local.name)
          } else if (specifier.type === 'ImportNamespaceSpecifier') {
            identifiers.push(specifier.local.name)
          }
        }
      }
			if (t.isVariableDeclaration(node)) {
				for (const decl of node.declarations) {
					if (t.isIdentifier(decl.id)) {
						identifiers.push(decl.id.name)
					}
				}
			}

			// defineProps 
			let definePropsCallExpr: t.CallExpression | null = null

      // Вариант A: defineProps<...>() — ExpressionStatement
      if (t.isExpressionStatement(node) && t.isCallExpression(node.expression)) {
        if (t.isIdentifier(node.expression.callee) && node.expression.callee.name === 'defineProps') {
          definePropsCallExpr = node.expression
        }
      }
      // Вариант B: const x = defineProps<...>()
      else if (
        t.isVariableDeclaration(node) &&
        node.declarations.length === 1
      ) {
        const decl = node.declarations[0]
        if (
          t.isVariableDeclarator(decl) &&
          t.isCallExpression(decl.init) &&
          t.isIdentifier(decl.init.callee) &&
          decl.init.callee.name === 'defineProps'
        ) {
          definePropsCallExpr = decl.init
        }
      }

      if (definePropsCallExpr) {
        const propNames = extractPropsFromDefineProps(definePropsCallExpr)
        identifiers.push(...propNames)
      }

			
			// Options Api (Not Script Setup)
      if (
        t.isExportDefaultDeclaration(node) ||
        (t.isVariableDeclaration(node) &&
         node.declarations.some((d: t.VariableDeclarator) => t.isIdentifier(d.id) && d.id.name === 'component'))
      ) {
        let objExpr = null

        if (t.isExportDefaultDeclaration(node)) {
          if (t.isCallExpression(node.declaration)) {
            if (t.isIdentifier(node.declaration.callee) && node.declaration.callee.name === 'defineComponent') {
              objExpr = node.declaration.arguments[0]
            }
          } else if (t.isObjectExpression(node.declaration)) {
            objExpr = node.declaration
          }
        }

        if (!objExpr || !t.isObjectExpression(objExpr)) continue

				const componentsProp = objExpr.properties.find(
					(p): p is t.ObjectProperty =>
						t.isObjectProperty(p) &&
						t.isIdentifier(p.key) &&
						p.key.name === 'components'
				)

				if (componentsProp && t.isObjectExpression(componentsProp.value)) {
					for (const prop of componentsProp.value.properties) {
						if (t.isObjectProperty(prop) && t.isIdentifier(prop.key)) {
							registeredComponents.push(prop.key.name) // ← Добавляем имя компонента
						}
					}
				}

        // Ищем setup в defineComponent({ ... })
				const setupNode = objExpr.properties.find((p: t.ObjectMethod | t.ObjectProperty | t.SpreadElement) => {
					return (
						(t.isObjectProperty(p) || t.isObjectMethod(p)) &&
						t.isIdentifier(p.key) &&
						p.key.name === 'setup'
					)
				})

				if (!setupNode) continue

				let returnStmt: t.ReturnStatement | null = null

				if (t.isObjectMethod(setupNode) && t.isBlockStatement(setupNode.body)) {
					returnStmt = setupNode.body.body.find((node: t.Statement) => t.isReturnStatement(node)) as t.ReturnStatement || null
				} else if (
					t.isObjectProperty(setupNode) &&
					(t.isFunctionExpression(setupNode.value) || t.isArrowFunctionExpression(setupNode.value))
				) {
					const fnBody = setupNode.value.body
					if (t.isBlockStatement(fnBody)) {
						returnStmt = fnBody.body.find((node: t.Statement) => t.isReturnStatement(node)) as t.ReturnStatement || null
					}
				}

				// Извлекаем имена из return { A, B }
				if (returnStmt && t.isObjectExpression(returnStmt.argument)) {
					for (const prop of returnStmt.argument.properties) {
						if (t.isObjectProperty(prop) && t.isIdentifier(prop.key)) {
							registeredComponents.push(prop.key.name)
						}
					}
				}
      }
    }

    return !isScriptSetup || isCompositionApi ? registeredComponents : identifiers
  } catch (e: any) {
    console.warn('⚠️ Ошибка парсинга скрипта:', e.message)
    return []
  }
}

function findDynamicComponentUsages(template: string): string[] {
  const dynamicComponents: string[] = []
  const regex = /<component[^>]+:is=["']([^"']+)["']/gi
  let match

  while ((match = regex.exec(template)) !== null) {
    const binding = match[1].trim()
    // Упрощённо: поддержим только идентификаторы (не сложные выражения)
    if (/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(binding)) {
      dynamicComponents.push(binding)
    }
  }

  return dynamicComponents
}

/**
 * Находит все кастомные теги в шаблоне (не HTML)
 */
function findCustomTags(template: string): string[] {
  const tags = new Set<string>()
  const regex = /<([a-zA-Z][a-zA-Z0-9\-]*)/g
  let match

  while ((match = regex.exec(template)) !== null) {
    const tag = match[1]
    if (!HTML_TAGS.has(tag)) {
      tags.add(tag)
    }
  }

  return Array.from(tags)
}

interface ComponentUsage {
  file: string
  component: string
  isAutoImported: boolean
  isRegistered: boolean
  isUnknown: boolean
}

/**
 * Рекурсивно сканирует директорию и обрабатывает .vue файлы
 */
async function scanDirectory(
  dir: string, 
  autoImportedComponents: Set<string>, 
  registeredComponents: Set<string>,
  options: ModuleOptions
): Promise<ComponentUsage[]> {
  const results: ComponentUsage[] = []
  if (!existsSync(dir)) {
    return results
  }

  const files = readdirSync(dir)
  for (const file of files) {
    const fullPath = join(dir, file)
    const stat = lstatSync(fullPath)

    if (stat.isDirectory()) {
      const subResults = await scanDirectory(fullPath, autoImportedComponents, registeredComponents, options)
      results.push(...subResults)
    } else if (extname(file) === '.vue') {
      try {
        const content = readFileSync(fullPath, 'utf-8')
        const { descriptor } = parse(content)

        const template = descriptor.template?.content
        const isScriptSetup = !!descriptor.scriptSetup
        const scriptContent = descriptor.scriptSetup?.content || descriptor.script?.content

        if (!template) continue

        const usedTags = findCustomTags(template)
        const dynamicComponents = findDynamicComponentUsages(template)
        const availableInTemplate = scriptContent
          ? findImportedIdentifiers(scriptContent, isScriptSetup)
          : []

        if (options.verbose && (usedTags.length > 0 || dynamicComponents.length > 0)) {
          console.log(`📄 Файл: ${fullPath}`)
          console.log(`  🏷️  Найденные теги: ${usedTags.join(', ')}`)
          console.log(`  🔄 Динамические компоненты: ${dynamicComponents.join(', ')}`)
          console.log(`  📥 Доступные в шаблоне: ${availableInTemplate.join(', ')}`)
        }

        // Обрабатываем динамические компоненты
        for (const componentName of dynamicComponents) {
          if (!availableInTemplate.includes(componentName)) {
            const isAutoImported = autoImportedComponents.has(componentName)
            const isRegistered = registeredComponents.has(componentName)
            const isUnknown = !isAutoImported && !isRegistered
            
            results.push({
              file: fullPath,
              component: componentName,
              isAutoImported,
              isRegistered,
              isUnknown
            })
          }
        }

        const importedSet = new Set(availableInTemplate)

        // Проверяем каждый использованный тег
        for (const tag of usedTags) {
          if (!importedSet.has(tag)) {
            const isAutoImported = autoImportedComponents.has(tag)
            const isRegistered = registeredComponents.has(tag)
            const isUnknown = !isAutoImported && !isRegistered
            
            // Показываем компоненты согласно настройкам
            if (isAutoImported || isRegistered || isUnknown) {
              results.push({
                file: fullPath,
                component: tag,
                isAutoImported,
                isRegistered,
                isUnknown
              })
            }
          }
        }
      } catch (e: any) {
        if (options.verbose) {
          console.error(`❌ Ошибка обработки файла ${fullPath}:`, e.message)
        }
      }
    }
  }
  
  return results
}

export default defineNuxtModule<ModuleOptions>({
  meta: {
    name: 'nuxt-component-checker',
    configKey: 'componentChecker',
    compatibility: {
      nuxt: '^3.0.0 || ^4.0.0'
    }
  },
  defaults: {
    enabled: true,
    scanDirs: ['pages', 'layouts', 'components'],
    verbose: false,
    showAutoImported: true,
    showRegistered: false,
    showUnknown: true
  },
  setup(options, nuxt) {
    if (!options.enabled) return

    const { resolve } = createResolver(import.meta.url)

    let registeredComponents = new Set<string>()
    
    nuxt.hook('components:extend', (components) => {
      // Сохраняем список зарегистрированных компонентов
      registeredComponents = new Set(components.map(c => c.pascalName))
      if (options.verbose) {
        console.log('🔧 Зарегистрированные компоненты:', Array.from(registeredComponents))
      }
    })

    nuxt.hook('build:done', async () => {
      if (options.verbose) {
        console.log('🔍 Запуск проверки компонентов...')
      }

      const projectRoot = nuxt.options.srcDir || nuxt.options.rootDir
      const allResults: ComponentUsage[] = []

      // Получаем автоимпортированные компоненты напрямую из файловой системы
      const autoImportedComponents = new Set<string>()
      
      // Проверяем разные возможные расположения components
      const possibleComponentsDirs = [
        join(projectRoot, 'components'),
        join(projectRoot, 'app', 'components'),
        join(projectRoot, '..', 'components') // для случая когда srcDir = app
      ]
      
      for (const componentsDir of possibleComponentsDirs) {
        if (options.verbose) {
          console.log(`🔍 Проверяю папку components: ${componentsDir}`)
        }
        try {
          if (existsSync(componentsDir)) {
            const files = readdirSync(componentsDir)
            for (const file of files) {
              if (file.endsWith('.vue')) {
                const name = basename(file, '.vue')
                autoImportedComponents.add(name)
              }
            }
            if (options.verbose) {
              console.log(`📁 Найденные компоненты в ${componentsDir}:`, Array.from(autoImportedComponents))
            }
          } else if (options.verbose) {
            console.log(`❌ Папка не существует: ${componentsDir}`)
          }
        } catch (e: any) {
          if (options.verbose) {
            console.warn(`⚠️ Не удалось прочитать папку ${componentsDir}:`, e.message)
          }
        }
      }

      // Сканируем app.vue если есть
      const appVuePaths = [
        join(projectRoot, 'app.vue'),
        join(projectRoot, 'app', 'app.vue')
      ]
      
      for (const appPath of appVuePaths) {
        if (existsSync(appPath)) {
          if (options.verbose) {
            console.log(`🔍 Сканирую app.vue: ${appPath}`)
          }
          try {
            const content = readFileSync(appPath, 'utf-8')
            const { descriptor } = parse(content)
            const template = descriptor.template?.content
            const isScriptSetup = !!descriptor.scriptSetup
            const scriptContent = descriptor.scriptSetup?.content || descriptor.script?.content

            if (template) {
              const usedTags = findCustomTags(template)
              const dynamicComponents = findDynamicComponentUsages(template)
              const availableInTemplate = scriptContent
                ? findImportedIdentifiers(scriptContent, isScriptSetup)
                : []

              if (options.verbose && (usedTags.length > 0 || dynamicComponents.length > 0)) {
                console.log(`📄 Файл: ${appPath}`)
                console.log(`  🏷️  Найденные теги: ${usedTags.join(', ')}`)
                console.log(`  🔄 Динамические компоненты: ${dynamicComponents.join(', ')}`)
                console.log(`  📥 Доступные в шаблоне: ${availableInTemplate.join(', ')}`)
              }

              // Обрабатываем динамические компоненты
              for (const componentName of dynamicComponents) {
                if (!availableInTemplate.includes(componentName)) {
                  const isAutoImported = autoImportedComponents.has(componentName)
                  const isRegistered = registeredComponents.has(componentName)
                  const isUnknown = !isAutoImported && !isRegistered
                  
                  allResults.push({
                    file: appPath,
                    component: componentName,
                    isAutoImported,
                    isRegistered,
                    isUnknown
                  })
                }
              }

              const importedSet = new Set(availableInTemplate)

              // Проверяем каждый использованный тег
              for (const tag of usedTags) {
                if (!importedSet.has(tag)) {
                  const isAutoImported = autoImportedComponents.has(tag)
                  const isRegistered = registeredComponents.has(tag)
                  const isUnknown = !isAutoImported && !isRegistered
                  
                  // Показываем компоненты согласно настройкам
                  if (isAutoImported || isRegistered || isUnknown) {
                    allResults.push({
                      file: appPath,
                      component: tag,
                      isAutoImported,
                      isRegistered,
                      isUnknown
                    })
                  }
                }
              }
            }
          } catch (e: any) {
            if (options.verbose) {
              console.error(`❌ Ошибка обработки файла ${appPath}:`, e.message)
            }
          }
          break
        }
      }

      // Сканируем указанные директории
      for (const dirName of options.scanDirs || []) {
        // Проверяем разные возможные расположения
        const possiblePaths = [
          join(projectRoot, dirName),
          join(projectRoot, 'app', dirName)
        ]
        
        let found = false
        for (const dirPath of possiblePaths) {
          if (existsSync(dirPath)) {
            if (options.verbose) {
              console.log(`🔍 Сканирую директорию: ${dirPath}`)
            }
            const results = await scanDirectory(dirPath, autoImportedComponents, registeredComponents, options)
            allResults.push(...results)
            if (options.verbose) {
              console.log(`📊 Найдено в ${dirName}: ${results.length} результатов`)
            }
            found = true
            break
          }
        }
        
        if (!found && options.verbose) {
          console.log(`⚠️ Директория ${dirName} не найдена`)
        }
      }

      // Выводим результаты
      if (allResults.length === 0) {
        if (options.verbose) {
          console.log('✅ Все компоненты корректно импортированы!')
        }
        return
      }

      console.log('\n🔍 Найденные компоненты:')
      
      const autoImported = allResults.filter(r => r.isAutoImported)
      const registered = allResults.filter(r => r.isRegistered && !r.isAutoImported)
      const unknown = allResults.filter(r => r.isUnknown)

      if (options.showAutoImported && autoImported.length > 0) {
        console.log('\n📦 Автоимпортированные компоненты:')
        autoImported.forEach(result => {
          console.log(`  ✅ ${result.component} в ${result.file}`)
        })
      }

      if (options.showRegistered && registered.length > 0) {
        console.log('\n🔧 Зарегистрированные компоненты:')
        registered.forEach(result => {
          console.log(`  🔧 ${result.component} в ${result.file}`)
        })
      }

      if (options.showUnknown && unknown.length > 0) {
        console.log('\n❓ Неизвестные компоненты:')
        unknown.forEach(result => {
          console.log(`  ⚠️  ${result.component} в ${result.file}`)
        })
      }

      console.log(`\n📊 Итого: ${autoImported.length} автоимпортированных, ${registered.length} зарегистрированных, ${unknown.length} неизвестных\n`)
    })
  }
})

// Экспортируем типы для использования в других проектах
export type { ModuleOptions, ComponentUsage }