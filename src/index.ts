import { defineNuxtModule } from '@nuxt/kit'
import { existsSync } from 'fs'
import { join } from 'path'
import type { ModuleOptions, ComponentUsage } from './types'
import { findAutoImportedComponents } from './helpers/component-discovery'
import { scanDirectory, scanAppVue } from './helpers/file-scanner'
import { formatResults } from './helpers/result-formatter'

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

      // Получаем автоимпортированные компоненты
      const autoImportedComponents = findAutoImportedComponents(projectRoot, options.verbose)

      // Сканируем app.vue если есть
      const appResults = scanAppVue(projectRoot, autoImportedComponents, registeredComponents, options)
      allResults.push(...appResults)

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
      formatResults(allResults, options)
    })
  }
})

// Экспортируем типы для использования в других проектах
export type { ModuleOptions, ComponentUsage }