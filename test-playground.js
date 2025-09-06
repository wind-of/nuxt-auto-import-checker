#!/usr/bin/env node

/**
 * Скрипт для автоматического тестирования playground
 */

import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

console.log('🧪 Запуск автоматического тестирования playground...\n')

// Функция для выполнения команды
function runCommand(command, args, cwd = __dirname) {
  return new Promise((resolve, reject) => {
    console.log(`📦 Выполняю: ${command} ${args.join(' ')} в ${cwd}`)
    
    const child = spawn(command, args, {
      cwd,
      stdio: 'inherit',
      shell: true
    })

    child.on('close', (code) => {
      if (code === 0) {
        resolve()
      } else {
        reject(new Error(`Команда завершилась с кодом ${code}`))
      }
    })

    child.on('error', (error) => {
      reject(error)
    })
  })
}

async function main() {
  try {
    // 1. Собираем модуль
    console.log('🔨 Шаг 1: Сборка модуля...')
    await runCommand('npm', ['run', 'build'])
    console.log('✅ Модуль собран успешно\n')

    // 2. Устанавливаем зависимости playground (если нужно)
    console.log('📦 Шаг 2: Проверка зависимостей playground...')
    const playgroundPath = join(__dirname, 'playground')
    
    try {
      await runCommand('npm', ['install'], playgroundPath)
      console.log('✅ Зависимости playground установлены\n')
    } catch (error) {
      console.log('⚠️ Зависимости уже установлены или произошла ошибка\n')
    }

    // 3. Запускаем тесты модуля
    console.log('🧪 Шаг 3: Запуск unit тестов...')
    await runCommand('npm', ['test'])
    console.log('✅ Unit тесты прошли успешно\n')

    // 4. Запускаем интеграционные тесты
    console.log('🔗 Шаг 4: Запуск интеграционных тестов...')
    await runCommand('npm', ['run', 'test:integration'])
    console.log('✅ Интеграционные тесты прошли успешно\n')

    console.log('🎉 Все тесты прошли успешно!')
    console.log('\n📋 Следующие шаги:')
    console.log('1. cd playground')
    console.log('2. npm run dev')
    console.log('3. Откройте http://localhost:3000')
    console.log('4. Проверьте консоль на вывод модуля')
    console.log('5. Переходите по страницам для тестирования')

  } catch (error) {
    console.error('❌ Ошибка при тестировании:', error.message)
    process.exit(1)
  }
}

main()