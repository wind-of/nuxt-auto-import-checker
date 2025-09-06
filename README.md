# Nuxt Component Checker

[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]

Nuxt модуль для обнаружения использования автоимпортированных компонентов в шаблонах Vue.

## Возможности

- 🔍 Автоматическое обнаружение компонентов в шаблонах
- 📦 Определение автоимпортированных компонентов Nuxt
- ❓ Выявление неизвестных/неопределенных компонентов
- 🎯 Поддержка динамических компонентов (`<component :is="...">`)
- ⚙️ Гибкая настройка сканирования

## Установка

```bash
# npm
npm install nuxt-component-checker

# yarn
yarn add nuxt-component-checker

# pnpm
pnpm add nuxt-component-checker
```

## Использование

Добавьте модуль в ваш `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: [
    'nuxt-component-checker'
  ],
  
  // Опциональная конфигурация
  componentChecker: {
    enabled: true,
    scanDirs: ['pages', 'layouts', 'components'],
    verbose: false,
    showAutoImported: true,
    showUnknown: true
  }
})
```

## Конфигурация

### Опции

| Опция | Тип | По умолчанию | Описание |
|-------|-----|--------------|----------|
| `enabled` | `boolean` | `true` | Включить/выключить модуль |
| `scanDirs` | `string[]` | `['pages', 'layouts', 'components']` | Директории для сканирования |
| `verbose` | `boolean` | `false` | Подробный вывод |
| `showAutoImported` | `boolean` | `true` | Показывать автоимпортированные компоненты |
| `showUnknown` | `boolean` | `true` | Показывать неизвестные компоненты |

### Пример конфигурации

```typescript
export default defineNuxtConfig({
  componentChecker: {
    // Сканировать только страницы
    scanDirs: ['pages'],
    
    // Показывать только неизвестные компоненты
    showAutoImported: false,
    showUnknown: true,
    
    // Включить подробный вывод
    verbose: true
  }
})
```

## Что анализирует модуль

Модуль анализирует Vue-файлы и определяет:

1. **Автоимпортированные компоненты** - компоненты из папки `components/`, которые автоматически доступны в шаблонах
2. **Неизвестные компоненты** - компоненты, которые используются в шаблоне, но не найдены в автоимпортах и не импортированы явно
3. **Динамические компоненты** - компоненты, используемые через `<component :is="...">`

## Пример вывода

```
🔍 Найденные компоненты:

📦 Автоимпортированные компоненты:
  ✅ MyButton в /pages/index.vue
  ✅ UserCard в /pages/profile.vue

❓ Неизвестные компоненты:
  ⚠️  UnknownComponent в /pages/test.vue
  ⚠️  MissingButton в /layouts/default.vue

📊 Итого: 2 автоимпортированных, 2 неизвестных
```

## Разработка

```bash
# Установка зависимостей
npm install

# Разработка с playground
npm run dev

# Сборка модуля
npm run build

# Запуск тестов
npm run test
```

## Лицензия

[MIT](./LICENSE)

<!-- Badges -->
[npm-version-src]: https://img.shields.io/npm/v/nuxt-component-checker/latest.svg?style=flat&colorA=18181B&colorB=28CF8D
[npm-version-href]: https://npmjs.com/package/nuxt-component-checker

[npm-downloads-src]: https://img.shields.io/npm/dm/nuxt-component-checker.svg?style=flat&colorA=18181B&colorB=28CF8D
[npm-downloads-href]: https://npmjs.com/package/nuxt-component-checker

[license-src]: https://img.shields.io/npm/l/nuxt-component-checker.svg?style=flat&colorA=18181B&colorB=28CF8D
[license-href]: https://npmjs.com/package/nuxt-component-checker