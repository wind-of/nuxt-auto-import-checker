# 🧪 Component Checker Playground

Этот playground предназначен для тестирования модуля `nuxt-auto-import-checker` на реальном Nuxt приложении.

## 🚀 Запуск

```bash
# Из корневой директории проекта
npm run build  # Собираем модуль
cd playground
npm run dev    # Запускаем playground
```

## 📋 Тестовые страницы

Playground содержит следующие страницы для тестирования различных сценариев:

### 🏠 [Главная страница](http://localhost:3000/)
- Базовое тестирование модуля
- Навигация по всем тестовым страницам
- Простые примеры автоимпортов и неизвестных компонентов

### 🔧 [Script Setup](http://localhost:3000/script-setup)
- Компоненты в `<script setup>` синтаксисе
- `defineProps` и `defineEmits`
- Автоимпорты, импорты и неизвестные компоненты
- Динамические компоненты
- Kebab-case варианты

### 🎯 [Composition API](http://localhost:3000/composition-api)
- `defineComponent` с Composition API
- Локальная регистрация в `components`
- Компоненты из `setup` return
- Условные компоненты и циклы

### ⚙️ [Options API](http://localhost:3000/options-api)
- Классический Options API
- Локальная регистрация компонентов
- Компоненты в директивах (`v-if`, `v-for`)
- Слоты и именованные слоты

### 🔀 [Mixed Scripts](http://localhost:3000/mixed-scripts)
- Одновременное использование `<script>` + `<script setup>`
- Компоненты из обоих скриптов
- Различные стили именования

### 🌍 [Global Components](http://localhost:3000/global-components)
- Nuxt встроенные компоненты
- Vue встроенные компоненты (Transition, Teleport, Suspense)
- Пользовательские глобальные компоненты

### 🎯 [Edge Cases](http://localhost:3000/edge-cases)
- Необычные имена компонентов (A, Z, Component1)
- Компоненты с подчеркиваниями
- Сложные динамические выражения
- Вложенные компоненты

### 🚀 [Auto Imports](http://localhost:3000/auto-imports)
- Стандартные автоимпорты
- Компоненты из подпапок (`base/`, `form/`, `ui/`)
- Lazy/Async компоненты
- Kebab-case варианты

## 🔍 Что проверяет модуль

При запуске playground модуль автоматически:

1. **Сканирует компоненты** в папке `components/`
2. **Анализирует файлы** `.vue` в `app/`, `pages/`, `layouts/`
3. **Классифицирует компоненты**:
   - ✅ **Автоимпортированные** - найдены в папке components
   - 🔧 **Зарегистрированные** - встроенные Nuxt/Vue компоненты
   - ⚠️ **Неизвестные** - не найдены нигде
4. **Выводит подробный отчет** в консоль

## 📊 Ожидаемые результаты

### Автоимпортированные компоненты:
- `TestButton` - из `components/TestButton.vue`
- `UserCard` - из `components/UserCard.vue`
- `BaseButton` - из `components/base/Button.vue`
- `FormInput` - из `components/form/Input.vue`
- `UiCard` - из `components/ui/Card.vue`
- `LazyTestButton` - из `components/lazy/TestButton.vue`

### Зарегистрированные компоненты:
- `NuxtLink`, `NuxtImg`, `NuxtTime` и другие Nuxt компоненты
- `Transition`, `TransitionGroup`, `Teleport`, `Suspense` - Vue компоненты

### Неизвестные компоненты:
- `UnknownComponent`, `MissingWidget` и другие несуществующие компоненты

## 🛠️ Конфигурация

Модуль настроен в `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: ['../src/index'],
  
  componentChecker: {
    enabled: true,
    verbose: true,
    showAutoImported: true,
    showRegistered: true,
    showUnknown: true
  }
})
```

## 🧪 Тестирование

1. Запустите playground: `npm run dev`
2. Откройте консоль браузера и терминал
3. Проверьте вывод модуля в терминале
4. Переходите по страницам и наблюдайте за изменениями в консоли
5. Модифицируйте компоненты и проверьте hot reload

## 📝 Добавление новых тестов

Чтобы добавить новые тестовые случаи:

1. Создайте новые компоненты в `components/`
2. Добавьте их использование на страницы
3. Перезапустите dev сервер
4. Проверьте результаты в консоли

## 🐛 Отладка

Если модуль работает неправильно:

1. Проверьте сборку модуля: `npm run build`
2. Убедитесь что модуль подключен в `nuxt.config.ts`
3. Проверьте консоль на ошибки
4. Включите verbose режим в конфигурации