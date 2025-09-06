/**
 * Преобразует массив имён компонентов из PascalCase в массив,
 * содержащий оригинальное имя + его kebab-case версию.
 * Особые случаи (например, 'NuxtLink' → 'nuxt-link') обрабатываются корректно.
 */
export function expandComponentNames(names: string[]): string[] {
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