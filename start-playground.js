#!/usr/bin/env node

/**
 * Скрипт для запуска playground
 */

import { spawn } from 'child_process'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

console.log('🚀 Запуск playground для тестирования модуля...\n')

async function runCommand(command, args, cwd = __dirname) {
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

    // 2. Запускаем playground
    console.log('🎮 Шаг 2: Запуск playground...')
    const playgroundPath = join(__dirname, 'playground')
    
    console.log('\n🎯 Playground запущен!')
    console.log('📋 Что проверить:')
    console.log('1. Откройте http://localhost:3000')
    console.log('2. Проверьте консоль терминала на вывод модуля')
    console.log('3. Переходите по страницам для тестирования разных случаев')
    console.log('4. Проверьте консоль браузера на ошибки')
    console.log('\n🔍 Ожидаемый вывод модуля:')
    console.log('- ✅ Автоимпортированные компоненты: TestButton, UserCard')
    console.log('- 🔧 Зарегистрированные компоненты: NuxtLink, NuxtImg и др.')
    console.log('- ⚠️ Неизвестные компоненты: UnknownComponent и др.')
    console.log('\nДля остановки нажмите Ctrl+C\n')
    
    await runCommand('npm', ['run', 'dev'], playgroundPath)

  } catch (error) {
    console.error('❌ Ошибка при запуске playground:', error.message)
    process.exit(1)
  }
}

main()