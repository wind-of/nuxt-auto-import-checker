import { describe, it, expect } from 'vitest'
import { expandComponentNames } from '../../src/utils/string'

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