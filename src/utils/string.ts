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

/**
 * Преобразует PascalCase в kebab-case
 */
export function pascalToKebab(name: string): string {
  return name
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([A-Z])([A-Z][a-z])/g, '$1-$2')
    .toLowerCase()
}

/**
 * Преобразует kebab-case в PascalCase
 */
export function kebabToPascal(name: string): string {
  return name
    .split('-')
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

/**
 * Проверяет, соответствует ли компонент автоимпортированному
 * Учитывает как PascalCase, так и kebab-case варианты
 */
export function isComponentAutoImported(componentName: string, autoImportedComponents: Set<string>): boolean {
  // Прямое совпадение
  if (autoImportedComponents.has(componentName)) {
    return true
  }
  
  // Если компонент в kebab-case, проверяем PascalCase версию
  if (componentName.includes('-')) {
    const pascalVersion = kebabToPascal(componentName)
    return autoImportedComponents.has(pascalVersion)
  }
  
  // Если компонент в PascalCase, проверяем kebab-case версию
  const kebabVersion = pascalToKebab(componentName)
  return autoImportedComponents.has(kebabVersion)
}