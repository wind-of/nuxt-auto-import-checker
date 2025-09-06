import { HTML_TAGS } from '../constants'

/**
 * Находит все кастомные теги в шаблоне (не HTML)
 */
export function findCustomTags(template: string): string[] {
  const tags = new Set<string>()
  // Поддерживаем буквы, цифры, дефисы и подчеркивания
  const regex = /<([a-zA-Z][a-zA-Z0-9\-_]*)/g
  let match

  while ((match = regex.exec(template)) !== null) {
    const tag = match[1]
    if (!HTML_TAGS.has(tag)) {
      tags.add(tag)
    }
  }

  return Array.from(tags)
}

/**
 * Находит использования динамических компонентов через <component :is="...">
 */
export function findDynamicComponentUsages(template: string): string[] {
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