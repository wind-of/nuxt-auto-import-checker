import { describe, it, expect } from 'vitest'
import { fileURLToPath } from 'node:url'
import { setup, $fetch } from '@nuxt/test-utils'

describe('nuxt-auto-import-checker integration', async () => {
  await setup({
    rootDir: fileURLToPath(new URL('../../playground', import.meta.url)),
  })

  it('renders the page', async () => {
    // Получаем HTML страницы
    const html = await $fetch('/')
    
    // Проверяем, что страница содержит наши компоненты
    expect(html).toContain('Component Checker Playground')
    expect(html).toContain('Автоимпортированная кнопка')
  })
})