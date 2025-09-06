import { describe, it, expect } from 'vitest'
import { findImportedIdentifiers } from '../../src/utils/script'

describe('findImportedIdentifiers', () => {
  it('should find imported components', () => {
    const script = `
      import TestButton from './TestButton.vue'
      import { UserCard } from './components'
      import * as Icons from './icons'
    `
    const result = findImportedIdentifiers(script, true)
    expect(result).toContain('TestButton')
    expect(result).toContain('UserCard')
    expect(result).toContain('Icons')
  })

  it('should find variable declarations', () => {
    const script = `
      const myVar = ref('test')
      let anotherVar = computed(() => 'value')
    `
    const result = findImportedIdentifiers(script, true)
    expect(result).toContain('myVar')
    expect(result).toContain('anotherVar')
  })

  it('should find defineProps identifiers', () => {
    const script = `
      const props = defineProps(['name', 'age'])
    `
    const result = findImportedIdentifiers(script, true)
    expect(result).toContain('name')
    expect(result).toContain('age')
  })

  it('should find defineProps with object syntax', () => {
    const script = `
      const props = defineProps({
        title: String,
        count: Number
      })
    `
    const result = findImportedIdentifiers(script, true)
    expect(result).toContain('title')
    expect(result).toContain('count')
  })

  it('should handle TypeScript defineProps', () => {
    const script = `
      const props = defineProps<{
        name: string
        age: number
      }>()
    `
    const result = findImportedIdentifiers(script, true)
    expect(result).toContain('name')
    expect(result).toContain('age')
  })

  it('should handle empty script', () => {
    const result = findImportedIdentifiers('', true)
    expect(result).toEqual([])
  })

  it('should handle Options API components', () => {
    const script = `
      export default {
        components: {
          TestButton,
          UserCard
        },
        setup() {
          return {
            localComponent: TestButton
          }
        }
      }
    `
    const result = findImportedIdentifiers(script, false)
    expect(result).toContain('TestButton')
    expect(result).toContain('UserCard')
    expect(result).toContain('localComponent')
  })

  it('should handle defineComponent', () => {
    const script = `
      import { defineComponent } from 'vue'
      
      export default defineComponent({
        components: {
          MyButton
        }
      })
    `
    const result = findImportedIdentifiers(script, false)
    expect(result).toContain('MyButton')
  })
})