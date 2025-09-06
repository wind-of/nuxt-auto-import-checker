<template>
  <div class="page">
    <h1>🔀 Mixed Scripts Components</h1>
    <p>Тестирование компонентов с одновременным использованием Options API и Composition API</p>
    
    <div class="section">
      <h2>Автоимпортированные компоненты:</h2>
      <TestButton>Mixed Scripts Button</TestButton>
      <UserCard name="Mixed User" email="mixed@example.com" />
    </div>
    
    <div class="section">
      <h2>Компоненты из Options API:</h2>
      <OptionsComponent />
      <LegacyWidget />
    </div>
    
    <div class="section">
      <h2>Компоненты из Composition API setup:</h2>
      <SetupComponent />
      <ModernWidget />
    </div>
    
    <div class="section">
      <h2>Неизвестные компоненты:</h2>
      <UnknownMixed />
      <MysteryComponent />
    </div>
    
    <div class="section">
      <h2>Глобальные компоненты:</h2>
      <GlobalMixed />
      <NuxtLayout />
    </div>
    
    <div class="section">
      <h2>Динамические компоненты из разных источников:</h2>
      <component :is="optionsComponent">From Options API</component>
      <component :is="setupComponent">From Setup API</component>
    </div>
    
    <div class="section">
      <h2>Компоненты с разными стилями именования:</h2>
      <kebab-case-component />
      <PascalCaseComponent />
      <snake_case_component />
    </div>

    <div class="section">
      <h2>Данные из разных скриптов:</h2>
      <p><strong>Options Data:</strong> {{ legacyData }}</p>
      <p><strong>Setup Data:</strong> {{ modernData }}</p>
      <p><strong>Options Component:</strong> {{ optionsComponent }}</p>
      <p><strong>Setup Component:</strong> {{ setupComponent }}</p>
      
      <div class="controls">
        <button @click="optionsMethod">Options Method</button>
        <button @click="setupMethod">Setup Method</button>
        <button @click="switchComponents">Switch Components</button>
      </div>
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<!-- Options API script -->
<script lang="ts">
// Имитируем импорты (компоненты не существуют)
// import OptionsComponent from './components/OptionsComponent.vue'
// import LegacyWidget from './components/LegacyWidget.vue'

export default {
  name: 'MixedScriptsComponent',
  
  components: {
    // OptionsComponent,
    // LegacyWidget
  },
  
  props: {
    mode: {
      type: String,
      default: 'mixed'
    }
  },
  
  data() {
    return {
      optionsComponent: 'TestButton',
      legacyData: 'from options API'
    }
  },
  
  methods: {
    optionsMethod() {
      console.log('Options API method called')
      this.legacyData = 'updated from options: ' + Date.now()
    },

    switchComponents() {
      this.optionsComponent = this.optionsComponent === 'TestButton' ? 'UserCard' : 'TestButton'
    }
  }
}
</script>

<!-- Composition API script setup -->
<script setup lang="ts">
import { ref } from 'vue';

// Имитируем импорты (компоненты не существуют)
// import SetupComponent from './components/SetupComponent.vue'
// import { ModernWidget } from './components/modern'

// Setup переменные
const setupComponent = ref('UserCard')
const modernData = ref('from setup API')

// Setup функции
const setupMethod = () => {
  console.log('Setup method called')
  modernData.value = 'updated from setup: ' + Date.now()
}

// Props (дополнительные к Options API)
const setupProps = defineProps<{
  setupMode?: boolean
}>()

// Emits
const emit = defineEmits<{
  setupEvent: [data: string]
}>()

// Используем переменные чтобы избежать предупреждений
console.log('Setup props:', setupProps)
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

.controls {
  margin: 16px 0;
}

.controls button {
  margin-right: 8px;
  margin-bottom: 8px;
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

button {
  padding: 8px 16px;
  background: #007acc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

button:hover {
  background: #005a9e;
}
</style>