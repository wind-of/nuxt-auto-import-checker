import { readFileSync, readdirSync, lstatSync, existsSync } from 'fs'
import { join, extname } from 'path'
import { parse } from '@vue/compiler-sfc'
import type { ComponentUsage, ModuleOptions } from '../types'
import { findCustomTags, findDynamicComponentUsages } from '../utils/template'
import { findImportedIdentifiers } from '../utils/script'
import { isComponentAutoImported } from '../utils/string'

/**
 * Обрабатывает один Vue файл и возвращает найденные компоненты
 */
export function processVueFile(
  filePath: string,
  autoImportedComponents: Set<string>,
  registeredComponents: Set<string>,
  options: ModuleOptions
): ComponentUsage[] {
  const results: ComponentUsage[] = []

  try {
    const content = readFileSync(filePath, 'utf-8')
    const { descriptor } = parse(content)

    const template = descriptor.template?.content
    const isScriptSetup = !!descriptor.scriptSetup
    const scriptSetupContent = descriptor.scriptSetup?.content
    const scriptContent = descriptor.script?.content

    if (!template) return results

    const usedTags = findCustomTags(template)
    const dynamicComponents = findDynamicComponentUsages(template)
    
    // Обрабатываем оба скрипта если есть
    let availableInTemplate: string[] = []
    
    if (scriptSetupContent) {
      // Для script setup получаем импорты и переменные
      availableInTemplate.push(...findImportedIdentifiers(scriptSetupContent, true))
    }
    
    if (scriptContent) {
      // Для обычного script получаем зарегистрированные компоненты
      availableInTemplate.push(...findImportedIdentifiers(scriptContent, false))
    }

    if (options.verbose && (usedTags.length > 0 || dynamicComponents.length > 0)) {
      console.log(`📄 Файл: ${filePath}`)
      console.log(`  🏷️  Найденные теги: ${usedTags.join(', ')}`)
      console.log(`  🔄 Динамические компоненты: ${dynamicComponents.join(', ')}`)
      console.log(`  📥 Доступные в шаблоне: ${availableInTemplate.join(', ')}`)
    }

    // Обрабатываем динамические компоненты
    for (const componentName of dynamicComponents) {
      if (!availableInTemplate.includes(componentName)) {
        const isAutoImported = isComponentAutoImported(componentName, autoImportedComponents)
        const isRegistered = registeredComponents.has(componentName)
        const isUnknown = !isAutoImported && !isRegistered
        
        results.push({
          file: filePath,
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
        const isAutoImported = isComponentAutoImported(tag, autoImportedComponents)
        const isRegistered = registeredComponents.has(tag)
        const isUnknown = !isAutoImported && !isRegistered
        
        // Показываем компоненты согласно настройкам
        if (isAutoImported || isRegistered || isUnknown) {
          results.push({
            file: filePath,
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
      console.error(`❌ Ошибка обработки файла ${filePath}:`, e.message)
    }
  }

  return results
}

/**
 * Рекурсивно сканирует директорию и обрабатывает .vue файлы
 */
export async function scanDirectory(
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
      const fileResults = processVueFile(fullPath, autoImportedComponents, registeredComponents, options)
      results.push(...fileResults)
    }
  }
  
  return results
}

/**
 * Сканирует app.vue файл
 */
export function scanAppVue(
  projectRoot: string,
  autoImportedComponents: Set<string>,
  registeredComponents: Set<string>,
  options: ModuleOptions
): ComponentUsage[] {
  const appVuePaths = [
    join(projectRoot, 'app.vue'),
    join(projectRoot, 'app', 'app.vue')
  ]
  
  for (const appPath of appVuePaths) {
    if (existsSync(appPath)) {
      if (options.verbose) {
        console.log(`🔍 Сканирую app.vue: ${appPath}`)
      }
      return processVueFile(appPath, autoImportedComponents, registeredComponents, options)
    }
  }

  return []
}