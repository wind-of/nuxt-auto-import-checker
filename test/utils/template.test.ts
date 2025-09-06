import { describe, it, expect } from 'vitest'
import { findCustomTags, findDynamicComponentUsages } from '../../src/utils/template'

describe('findCustomTags', () => {
  it('should find custom components in template', () => {
    const template = `
      <div>
        <TestButton />
        <UserCard name="John" />
        <p>Some text</p>
      </div>
    `
    const result = findCustomTags(template)
    expect(result).toEqual(['TestButton', 'UserCard'])
  })

  it('should ignore HTML tags', () => {
    const template = `
      <div>
        <p>Text</p>
        <button>Click</button>
        <CustomComponent />
      </div>
    `
    const result = findCustomTags(template)
    expect(result).toEqual(['CustomComponent'])
  })

  it('should handle kebab-case components', () => {
    const template = `
      <div>
        <test-button />
        <user-card />
      </div>
    `
    const result = findCustomTags(template)
    expect(result).toEqual(['test-button', 'user-card'])
  })

  it('should handle components with underscores', () => {
    const template = `
      <div>
        <Component_With_Underscores />
        <snake_case_component />
      </div>
    `
    const result = findCustomTags(template)
    expect(result).toEqual(['Component_With_Underscores', 'snake_case_component'])
  })

  it('should handle empty template', () => {
    const result = findCustomTags('')
    expect(result).toEqual([])
  })

  it('should handle self-closing and regular tags', () => {
    const template = `
      <CustomComponent />
      <AnotherComponent>content</AnotherComponent>
    `
    const result = findCustomTags(template)
    expect(result).toEqual(['CustomComponent', 'AnotherComponent'])
  })
})

describe('findDynamicComponentUsages', () => {
  it('should find dynamic component usages', () => {
    const template = `
      <component :is="currentComponent" />
      <component :is="anotherComponent" />
    `
    const result = findDynamicComponentUsages(template)
    expect(result).toEqual(['currentComponent', 'anotherComponent'])
  })

  it('should handle single quotes', () => {
    const template = `<component :is='myComponent' />`
    const result = findDynamicComponentUsages(template)
    expect(result).toEqual(['myComponent'])
  })

  it('should ignore complex expressions', () => {
    const template = `
      <component :is="condition ? ComponentA : ComponentB" />
      <component :is="simpleComponent" />
    `
    const result = findDynamicComponentUsages(template)
    expect(result).toEqual(['simpleComponent'])
  })

  it('should handle empty template', () => {
    const result = findDynamicComponentUsages('')
    expect(result).toEqual([])
  })

  it('should handle multiple attributes', () => {
    const template = `
      <component :is="myComponent" class="test" />
    `
    const result = findDynamicComponentUsages(template)
    expect(result).toEqual(['myComponent'])
  })
})