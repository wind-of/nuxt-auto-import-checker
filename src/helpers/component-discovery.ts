import { readFileSync, readdirSync, existsSync } from 'fs'
import { join, basename } from 'path'

/**
 * Находит автоимпортированные компоненты в папке components
 */
export function findAutoImportedComponents(projectRoot: string, verbose = false): Set<string> {
  const autoImportedComponents = new Set<string>()
  
  // Проверяем разные возможные расположения components
  const possibleComponentsDirs = [
    join(projectRoot, 'components'),
    join(projectRoot, 'app', 'components'),
    join(projectRoot, '..', 'components') // для случая когда srcDir = app
  ]
  
  for (const componentsDir of possibleComponentsDirs) {
    if (verbose) {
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
        if (verbose) {
          console.log(`📁 Найденные компоненты в ${componentsDir}:`, Array.from(autoImportedComponents))
        }
      } else if (verbose) {
        console.log(`❌ Папка не существует: ${componentsDir}`)
      }
    } catch (e: any) {
      if (verbose) {
        console.warn(`⚠️ Не удалось прочитать папку ${componentsDir}:`, e.message)
      }
    }
  }

  return autoImportedComponents
}