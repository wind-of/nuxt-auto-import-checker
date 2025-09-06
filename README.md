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
npm install nuxt-auto-import-checker

# yarn
yarn add nuxt-auto-import-checker

# pnpm
pnpm add nuxt-auto-import-checker
```

## Использование

Добавьте модуль в ваш `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: [
    'nuxt-auto-import-checker'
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
[npm-version-src]: https://img.shields.io/npm/v/nuxt-auto-import-checker/latest.svg?style=flat&colorA=18181B&colorB=28CF8D
[npm-version-href]: https://npmjs.com/package/nuxt-auto-import-checker

[npm-downloads-src]: https://img.shields.io/npm/dm/nuxt-auto-import-checker.svg?style=flat&colorA=18181B&colorB=28CF8D
[npm-downloads-href]: https://npmjs.com/package/nuxt-auto-import-checker

[license-src]: https://img.shields.io/npm/l/nuxt-auto-import-checker.svg?style=flat&colorA=18181B&colorB=28CF8D
[license-href]: https://npmjs.com/package/nuxt-auto-import-checker## Archite
cture

The module is organized into a clean, modular structure:

```
src/
├── types.ts              # TypeScript interfaces and types
├── constants.ts           # HTML tags and other constants
├── index.ts              # Main Nuxt module definition
├── utils/                # Pure utility functions
│   ├── string.ts         # String manipulation utilities
│   ├── template.ts       # Vue template parsing utilities
│   └── script.ts         # JavaScript/TypeScript AST parsing
└── helpers/              # Business logic helpers
    ├── component-discovery.ts  # Auto-imported component discovery
    ├── file-scanner.ts         # Vue file scanning and processing
    └── result-formatter.ts     # Output formatting and display
```

## Development

```bash
# Install dependencies
npm install

# Generate type stubs
npm run dev:prepare

# Develop with the playground
npm run dev

# Build the playground
npm run dev:build

# Run ESLint
npm run lint

# Run unit tests
npm run test
npm run test:watch

# Run integration tests
npm run test:integration

# Release new version
npm run release
```

## Testing

The module includes comprehensive test coverage:

- **Unit Tests**: Test individual utility functions and helpers
- **Integration Tests**: Test the module in a real Nuxt environment
- **Coverage**: 31 passing tests covering all major functionality

```bash
# Run all unit tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run integration tests (requires Nuxt environment)
npm run test:integration
```