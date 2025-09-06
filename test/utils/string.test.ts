import { describe, it, expect } from 'vitest'
import { expandComponentNames, pascalToKebab, kebabToPascal, isComponentAutoImported } from '../../src/utils/string'

describe('expandComponentNames', () => {
  it('should convert PascalCase to kebab-case', () => {
    const result = expandComponentNames(['TestButton'])
    expect(result).toEqual(['TestButton', 'test-button'])
  })

  it('should handle multiple components', () => {
    const result = expandComponentNames(['UserCard', 'NavBar'])
    expect(result).toEqual(['UserCard', 'user-card', 'NavBar', 'nav-bar'])
  })

  it('should handle special cases like NuxtLink', () => {
    const result = expandComponentNames(['NuxtLink'])
    expect(result).toEqual(['NuxtLink', 'nuxt-link'])
  })

  it('should handle consecutive capitals', () => {
    const result = expandComponentNames(['XMLParser'])
    expect(result).toEqual(['XMLParser', 'xml-parser'])
  })

  it('should handle empty array', () => {
    const result = expandComponentNames([])
    expect(result).toEqual([])
  })

  it('should handle single letter components', () => {
    const result = expandComponentNames(['A'])
    expect(result).toEqual(['A', 'a'])
  })
})

describe('pascalToKebab', () => {
  it('should convert PascalCase to kebab-case', () => {
    expect(pascalToKebab('TestButton')).toBe('test-button')
    expect(pascalToKebab('UserCard')).toBe('user-card')
    expect(pascalToKebab('NuxtLink')).toBe('nuxt-link')
  })

  it('should handle consecutive capitals', () => {
    expect(pascalToKebab('XMLParser')).toBe('xml-parser')
    expect(pascalToKebab('HTMLElement')).toBe('html-element')
  })

  it('should handle single letter', () => {
    expect(pascalToKebab('A')).toBe('a')
  })
})

describe('kebabToPascal', () => {
  it('should convert kebab-case to PascalCase', () => {
    expect(kebabToPascal('test-button')).toBe('TestButton')
    expect(kebabToPascal('user-card')).toBe('UserCard')
    expect(kebabToPascal('nuxt-link')).toBe('NuxtLink')
  })

  it('should handle single word', () => {
    expect(kebabToPascal('button')).toBe('Button')
  })

  it('should handle multiple dashes', () => {
    expect(kebabToPascal('my-custom-component')).toBe('MyCustomComponent')
  })
})

describe('isComponentAutoImported', () => {
  const autoImportedComponents = new Set(['TestButton', 'UserCard', 'ProductCard'])

  it('should match exact PascalCase names', () => {
    expect(isComponentAutoImported('TestButton', autoImportedComponents)).toBe(true)
    expect(isComponentAutoImported('UserCard', autoImportedComponents)).toBe(true)
    expect(isComponentAutoImported('ProductCard', autoImportedComponents)).toBe(true)
  })

  it('should match kebab-case versions of PascalCase components', () => {
    expect(isComponentAutoImported('test-button', autoImportedComponents)).toBe(true)
    expect(isComponentAutoImported('user-card', autoImportedComponents)).toBe(true)
    expect(isComponentAutoImported('product-card', autoImportedComponents)).toBe(true)
  })

  it('should return false for unknown components', () => {
    expect(isComponentAutoImported('UnknownComponent', autoImportedComponents)).toBe(false)
    expect(isComponentAutoImported('unknown-component', autoImportedComponents)).toBe(false)
  })

  it('should handle components with underscores as unknown', () => {
    expect(isComponentAutoImported('Component_With_Underscores', autoImportedComponents)).toBe(false)
    expect(isComponentAutoImported('snake_case_component', autoImportedComponents)).toBe(false)
  })
})