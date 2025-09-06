import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { findAutoImportedComponents } from '../../src/helpers/component-discovery'
import * as fs from 'fs'

// Mock fs module
vi.mock('fs')

describe('findAutoImportedComponents', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('should find components in components directory', () => {
    const mockExistsSync = vi.mocked(fs.existsSync)
    const mockReaddirSync = vi.mocked(fs.readdirSync)

    mockExistsSync.mockImplementation((path) => {
      return path.toString().includes('components')
    })

    mockReaddirSync.mockReturnValue([
      'TestButton.vue',
      'UserCard.vue',
      'README.md'
    ] as any)

    const result = findAutoImportedComponents('/project/root')
    
    expect(result.has('TestButton')).toBe(true)
    expect(result.has('UserCard')).toBe(true)
    expect(result.has('README')).toBe(false)
  })

  it('should handle non-existent components directory', () => {
    const mockExistsSync = vi.mocked(fs.existsSync)
    mockExistsSync.mockReturnValue(false)

    const result = findAutoImportedComponents('/project/root')
    
    expect(result.size).toBe(0)
  })

  it('should try multiple possible component directories', () => {
    const mockExistsSync = vi.mocked(fs.existsSync)
    const mockReaddirSync = vi.mocked(fs.readdirSync)

    // First two paths don't exist, third one does
    mockExistsSync
      .mockReturnValueOnce(false) // /project/root/components
      .mockReturnValueOnce(false) // /project/root/app/components  
      .mockReturnValueOnce(true)  // /project/components

    mockReaddirSync.mockReturnValue(['MyComponent.vue'] as any)

    const result = findAutoImportedComponents('/project/root')
    
    expect(result.has('MyComponent')).toBe(true)
    expect(mockExistsSync).toHaveBeenCalledTimes(3)
  })

  it('should handle read errors gracefully', () => {
    const mockExistsSync = vi.mocked(fs.existsSync)
    const mockReaddirSync = vi.mocked(fs.readdirSync)

    mockExistsSync.mockReturnValue(true)
    mockReaddirSync.mockImplementation(() => {
      throw new Error('Permission denied')
    })

    const result = findAutoImportedComponents('/project/root')
    
    expect(result.size).toBe(0)
  })

  it('should log verbose output when enabled', () => {
    const mockExistsSync = vi.mocked(fs.existsSync)
    const mockReaddirSync = vi.mocked(fs.readdirSync)
    const consoleSpy = vi.spyOn(console, 'log').mockImplementation(() => {})

    mockExistsSync.mockReturnValue(true)
    mockReaddirSync.mockReturnValue(['TestComponent.vue'] as any)

    findAutoImportedComponents('/project/root', true)
    
    expect(consoleSpy).toHaveBeenCalled()
    
    consoleSpy.mockRestore()
  })
})