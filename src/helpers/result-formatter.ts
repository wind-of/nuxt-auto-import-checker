import type { ComponentUsage, ModuleOptions } from '../types'

/**
 * Форматирует и выводит результаты сканирования
 */
export function formatResults(results: ComponentUsage[], options: ModuleOptions): void {
  if (results.length === 0) {
    if (options.verbose) {
      console.log('✅ Все компоненты корректно импортированы!')
    }
    return
  }

  console.log('\n🔍 Найденные компоненты:')
  
  const autoImported = results.filter(r => r.isAutoImported)
  const registered = results.filter(r => r.isRegistered && !r.isAutoImported)
  const unknown = results.filter(r => r.isUnknown)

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
}