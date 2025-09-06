<template>
  <div class="page">
    <h1>🔧 Script Setup Components</h1>
    <p>Тестирование компонентов в script setup синтаксисе</p>
    
    <div class="section">
      <h2>Автоимпортированные компоненты:</h2>
      <TestButton>Auto-imported Button</TestButton>
      <UserCard name="John" email="john@example.com" />
    </div>
    
    <div class="section">
      <h2>Импортированные компоненты:</h2>
      <!-- Эти компоненты будут показаны как неизвестные, так как мы их не создали -->
      <ImportedButton />
      <CustomIcon />
    </div>
    
    <div class="section">
      <h2>Неизвестные компоненты:</h2>
      <UnknownComponent />
      <MissingWidget />
    </div>
    
    <div class="section">
      <h2>Глобально зарегистрированные:</h2>
      <GlobalComponent />
      <NuxtLink to="/">Home</NuxtLink>
    </div>
    
    <div class="section">
      <h2>Динамические компоненты:</h2>
      <component :is="currentComponent" />
      <component :is="dynamicWidget" />
    </div>
    
    <div class="section">
      <h2>HTML теги (должны игнорироваться):</h2>
      <div>
        <p>Text content</p>
        <button>HTML Button</button>
      </div>
    </div>
    
    <div class="section">
      <h2>Kebab-case компоненты:</h2>
      <test-button>Kebab Case Button</test-button>
      <user-card name="Jane" email="jane@example.com" />
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue';

// Имитируем импорты (компоненты не существуют, но это покажет как модуль их обрабатывает)
// import ImportedButton from './components/ImportedButton.vue'
// import { CustomIcon } from './components/icons'

// Переменные для динамических компонентов
const currentComponent = ref('TestButton')
const dynamicWidget = ref('UserCard')

// Props для демонстрации
const props = defineProps<{
  title?: string
  count?: number
  isVisible?: boolean
}>()

// Emits для демонстрации
const emit = defineEmits<{
  click: [id: string]
  update: [value: number]
}>()

// Другие переменные
const message = ref('Hello from Script Setup')
const items = reactive([1, 2, 3])
</script>

<style scoped>
.page {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.section {
  margin: 30px 0;
  padding: 20px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  background: #f9f9f9;
}

.section h2 {
  margin-top: 0;
  color: #333;
}

.back-link {
  margin-top: 40px;
  text-align: center;
}

.back-link a {
  color: #007acc;
  text-decoration: none;
  padding: 8px 16px;
  border: 1px solid #007acc;
  border-radius: 4px;
}

.back-link a:hover {
  background: #007acc;
  color: white;
}
</style>