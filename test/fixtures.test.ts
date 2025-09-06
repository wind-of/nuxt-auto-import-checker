import { describe, it, expect, vi, beforeEach } from 'vitest'
import { readFileSync } from 'fs'
import { join } from 'path'
import { parse } from '@vue/compiler-sfc'
import { processVueFile } from '../src/helpers/file-scanner'
import type { ModuleOptions } from '../src/types'

describe('SFC Fixtures Tests', () => {
  const fixturesDir = join(__dirname, 'fixtures')
  
  // Мокаем автоимпортированные компоненты
  const autoImportedComponents = new Set([
    'TestButton', 'UserCard', 'ProductCard', 'NavigationMenu',
    'FormInput', 'FormButton', 'FormSelect', 'ModalDialog', 'ModalConfirm',
    'CardHeader', 'CardBody', 'CardFooter', 'IconHome', 'IconUser', 'IconSettings',
    'ButtonPrimary', 'ButtonSecondary', 'LazyHeavyComponent', 'LazyDataTable', 'AsyncChart'
  ])
  
  // Мокаем зарегистрированные компоненты
  const registeredComponents = new Set([
    'NuxtLink', 'NuxtImg', 'NuxtPicture', 'NuxtLayout', 'NuxtPage',
    'NuxtLoadingIndicator', 'NuxtRouteAnnouncer', 'NuxtTime',
    'ClientOnly', 'DevOnly', 'Teleport', 'Suspense', 'KeepAlive',
    'Transition', 'TransitionGroup', 'GlobalButton', 'GlobalModal', 'GlobalToast'
  ])
  
  const options: ModuleOptions = {
    enabled: true,
    verbose: true,
    showAutoImported: true,
    showRegistered: true,
    showUnknown: true
  }

  describe('Script Setup Components', () => {
    it('should correctly identify components in script setup', () => {
      const filePath = join(fixturesDir, 'script-setup.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные компоненты
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      
      // Проверяем зарегистрированные компоненты
      const registered = results.filter(r => r.isRegistered)
      expect(registered.some(r => r.component === 'NuxtLink')).toBe(true)
      
      // Проверяем неизвестные компоненты
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'UnknownComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingWidget')).toBe(true)
      
      // Проверяем что импортированные компоненты не попали в результат
      expect(results.some(r => r.component === 'ImportedButton')).toBe(false)
      expect(results.some(r => r.component === 'CustomIcon')).toBe(false)
    })
  })

  describe('Composition API Components', () => {
    it('should correctly identify components in composition API', () => {
      const filePath = join(fixturesDir, 'composition-api.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      
      // Проверяем неизвестные
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'UnknownWidget')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ConditionalComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ListItem')).toBe(true)
      
      // Проверяем что локально зарегистрированные компоненты не попали в результат
      expect(results.some(r => r.component === 'LocalButton')).toBe(false)
      expect(results.some(r => r.component === 'CustomModal')).toBe(false)
    })
  })

  describe('Options API Components', () => {
    it('should correctly identify components in options API', () => {
      const filePath = join(fixturesDir, 'options-api.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      
      // Проверяем зарегистрированные
      const registered = results.filter(r => r.isRegistered)
      expect(registered.some(r => r.component === 'NuxtTime')).toBe(true)
      
      // Проверяем неизвестные
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'UnknownElement')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingWidget')).toBe(true)
      expect(unknown.some(r => r.component === 'UndefinedComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'GlobalWidget')).toBe(true)
      expect(unknown.some(r => r.component === 'ConditionalWidget')).toBe(true)
      expect(unknown.some(r => r.component === 'OptionalComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ItemComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'SlotComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'HeaderComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ContentComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'FooterComponent')).toBe(true)
      
      // Проверяем что локально зарегистрированные компоненты не попали в результат
      expect(results.some(r => r.component === 'OptionsButton')).toBe(false)
      expect(results.some(r => r.component === 'DataTable')).toBe(false)
      expect(results.some(r => r.component === 'FormInput')).toBe(false)
    })
  })

  describe('Mixed Scripts Components', () => {
    it('should correctly handle components with both options and setup scripts', () => {
      const filePath = join(fixturesDir, 'mixed-scripts.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      
      // Проверяем зарегистрированные
      const registered = results.filter(r => r.isRegistered)
      expect(registered.some(r => r.component === 'NuxtLayout')).toBe(true)
      
      // Проверяем неизвестные
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'UnknownMixed')).toBe(true)
      expect(unknown.some(r => r.component === 'MysteryComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'GlobalMixed')).toBe(true)
      
      // Проверяем различные стили именования компонентов
      expect(unknown.some(r => r.component === 'kebab-case-component')).toBe(true)
      expect(unknown.some(r => r.component === 'PascalCaseComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'snake_case_component')).toBe(true)
      
      // Проверяем что локально зарегистрированные компоненты не попали в результат
      // (они должны быть доступны в шаблоне и поэтому исключены из результатов)
      expect(results.some(r => r.component === 'OptionsComponent')).toBe(false)
      expect(results.some(r => r.component === 'LegacyWidget')).toBe(false)
      expect(results.some(r => r.component === 'SetupComponent')).toBe(false)
      expect(results.some(r => r.component === 'ModernWidget')).toBe(false)
    })
  })

  describe('Global Components', () => {
    it('should correctly identify global components', () => {
      const filePath = join(fixturesDir, 'global-components.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      
      // Проверяем зарегистрированные (глобальные)
      const registered = results.filter(r => r.isRegistered)
      expect(registered.some(r => r.component === 'NuxtLink')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtImg')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtPicture')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtLayout')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtPage')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtLoadingIndicator')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtRouteAnnouncer')).toBe(true)
      expect(registered.some(r => r.component === 'NuxtTime')).toBe(true)
      expect(registered.some(r => r.component === 'Teleport')).toBe(true)
      expect(registered.some(r => r.component === 'Suspense')).toBe(true)
      expect(registered.some(r => r.component === 'KeepAlive')).toBe(true)
      expect(registered.some(r => r.component === 'Transition')).toBe(true)
      expect(registered.some(r => r.component === 'TransitionGroup')).toBe(true)
      expect(registered.some(r => r.component === 'ClientOnly')).toBe(true)
      expect(registered.some(r => r.component === 'DevOnly')).toBe(true)
      expect(registered.some(r => r.component === 'GlobalButton')).toBe(true)
      expect(registered.some(r => r.component === 'GlobalModal')).toBe(true)
      expect(registered.some(r => r.component === 'GlobalToast')).toBe(true)
      
      // Проверяем неизвестные
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'AsyncComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'CachedComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'TransitionComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'UnknownGlobal')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingGlobalComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'GlobalClientComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'GlobalDevComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'AppHeader')).toBe(true)
      expect(unknown.some(r => r.component === 'AppFooter')).toBe(true)
      expect(unknown.some(r => r.component === 'BaseButton')).toBe(true)
      expect(unknown.some(r => r.component === 'BaseInput')).toBe(true)
      expect(unknown.some(r => r.component === 'IconArrow')).toBe(true)
      expect(unknown.some(r => r.component === 'IconClose')).toBe(true)
    })
  })

  describe('Edge Cases', () => {
    it('should handle edge cases correctly', () => {
      const filePath = join(fixturesDir, 'edge-cases.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем компоненты с необычными именами
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'Component1')).toBe(true)
      expect(unknown.some(r => r.component === 'Component_With_Underscores')).toBe(true)
      expect(unknown.some(r => r.component === 'component-with-dashes')).toBe(true)
      expect(unknown.some(r => r.component === 'ComponentWithVeryLongNameThatShouldStillWork')).toBe(true)
      expect(unknown.some(r => r.component === 'A')).toBe(true)
      expect(unknown.some(r => r.component === 'Z')).toBe(true)
      
      // Проверяем компоненты в различных контекстах
      expect(unknown.some(r => r.component === 'ConditionalComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'AnotherConditional')).toBe(true)
      expect(unknown.some(r => r.component === 'LoopComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'IndexComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'SlotWrapper')).toBe(true)
      expect(unknown.some(r => r.component === 'SlotHeaderComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'SlotContentComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'SlotFooterComponent')).toBe(true)
      
      // Проверяем компоненты с различными директивами
      expect(unknown.some(r => r.component === 'BoundComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'SpreadComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'DirectiveComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ModelComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'CustomDirectiveComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'EventComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'RefComponent')).toBe(true)
      
      // Проверяем различные стили тегов
      expect(unknown.some(r => r.component === 'SelfClosing')).toBe(true)
      expect(unknown.some(r => r.component === 'NotSelfClosing')).toBe(true)
      expect(unknown.some(r => r.component === 'WithContent')).toBe(true)
      
      // Проверяем вложенные компоненты
      expect(unknown.some(r => r.component === 'OuterComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'InnerComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'DeepComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'ActiveComponent')).toBe(true)
      
      // Проверяем edge case компоненты
      expect(unknown.some(r => r.component === 'UnknownEdgeCase')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingEdgeComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'UndefinedEdgeWidget')).toBe(true)
      
      // Проверяем что HTML теги не попали в результат
      expect(results.some(r => r.component === 'div')).toBe(false)
      expect(results.some(r => r.component === 'data')).toBe(false)
      expect(results.some(r => r.component === 'time')).toBe(false)
      expect(results.some(r => r.component === 'output')).toBe(false)
    })
  })

  describe('Auto Imports', () => {
    it('should correctly identify auto-imported components', () => {
      const filePath = join(fixturesDir, 'auto-imports.vue')
      const results = processVueFile(filePath, autoImportedComponents, registeredComponents, options)
      
      // Проверяем автоимпортированные компоненты
      const autoImported = results.filter(r => r.isAutoImported)
      expect(autoImported.some(r => r.component === 'TestButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'UserCard')).toBe(true)
      expect(autoImported.some(r => r.component === 'ProductCard')).toBe(true)
      expect(autoImported.some(r => r.component === 'NavigationMenu')).toBe(true)
      expect(autoImported.some(r => r.component === 'FormInput')).toBe(true)
      expect(autoImported.some(r => r.component === 'FormButton')).toBe(true)
      expect(autoImported.some(r => r.component === 'FormSelect')).toBe(true)
      expect(autoImported.some(r => r.component === 'ModalDialog')).toBe(true)
      expect(autoImported.some(r => r.component === 'ModalConfirm')).toBe(true)
      expect(autoImported.some(r => r.component === 'CardHeader')).toBe(true)
      expect(autoImported.some(r => r.component === 'CardBody')).toBe(true)
      expect(autoImported.some(r => r.component === 'CardFooter')).toBe(true)
      expect(autoImported.some(r => r.component === 'IconHome')).toBe(true)
      expect(autoImported.some(r => r.component === 'IconUser')).toBe(true)
      expect(autoImported.some(r => r.component === 'IconSettings')).toBe(true)
      expect(autoImported.some(r => r.component === 'ButtonPrimary')).toBe(true)
      expect(autoImported.some(r => r.component === 'ButtonSecondary')).toBe(true)
      expect(autoImported.some(r => r.component === 'LazyHeavyComponent')).toBe(true)
      expect(autoImported.some(r => r.component === 'LazyDataTable')).toBe(true)
      expect(autoImported.some(r => r.component === 'AsyncChart')).toBe(true)
      
      // Проверяем kebab-case версии (должны быть автоимпортированными)
      expect(autoImported.some(r => r.component === 'test-button')).toBe(true)
      expect(autoImported.some(r => r.component === 'user-card')).toBe(true)
      expect(autoImported.some(r => r.component === 'product-card')).toBe(true)
      expect(autoImported.some(r => r.component === 'navigation-menu')).toBe(true)
      
      // Проверяем неизвестные компоненты
      const unknown = results.filter(r => r.isUnknown)
      expect(unknown.some(r => r.component === 'UnknownAutoImport')).toBe(true)
      expect(unknown.some(r => r.component === 'MissingAutoComponent')).toBe(true)
      expect(unknown.some(r => r.component === 'NotFoundWidget')).toBe(true)
      expect(unknown.some(r => r.component === 'TEST-BUTTON')).toBe(true)
    })
  })
})