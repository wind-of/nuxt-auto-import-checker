<template>
  <div class="page">
    <h1>🚀 Auto Imports</h1>
    <p>Тестирование автоимпортированных компонентов</p>
    
    <div class="section">
      <h2>Стандартные автоимпорты:</h2>
      <TestButton>Standard Auto Import</TestButton>
      <UserCard name="Auto User" email="auto@example.com" />
    </div>
    
    <div class="section">
      <h2>Компоненты из подпапок:</h2>
      <BaseButton />
      <BaseInput />
      <BaseModal />
      <FormButton />
      <FormInput />
      <FormSelect />
      <UiButton />
      <UiCard />
      <UiModal />
    </div>
    
    <div class="section">
      <h2>Lazy/Async компоненты:</h2>
      <LazyTestButton />
      <LazyUserCard />
      <AsyncComponent />
      <AsyncWidget />
      <DeferredComponent />
    </div>
    
    <div class="section">
      <h2>Kebab-case варианты:</h2>
      <test-button>Kebab Case Auto Import</test-button>
      <user-card name="Kebab User" email="kebab@example.com" />
      <base-button />
      <form-input />
      <ui-modal />
    </div>
    
    <div class="section">
      <h2>Компоненты с префиксами:</h2>
      <AppButton />
      <AppHeader />
      <AppFooter />
      <TheButton />
      <TheHeader />
      <TheNavigation />
    </div>
    
    <div class="section">
      <h2>Компоненты из библиотек:</h2>
      <VButton />
      <VCard />
      <VModal />
      <ElButton />
      <ElInput />
      <ElTable />
      <AButton />
      <ACard />
      <AModal />
    </div>
    
    <div class="section">
      <h2>Динамические автоимпорты:</h2>
      <component :is="autoImportComponent" />
      <component :is="lazyComponent" />
      <component :is="kebabComponent" />
    </div>
    
    <div class="section">
      <h2>Условные автоимпорты:</h2>
      <ConditionalAutoImport v-if="showConditional" />
      <OptionalAutoImport v-show="showOptional" />
      <ToggleableComponent v-if="isToggled" />
    </div>
    
    <div class="section">
      <h2>Автоимпорты в циклах:</h2>
      <AutoImportItem 
        v-for="item in autoItems" 
        :key="item.id" 
        :item="item" 
      />
    </div>

    <div class="section">
      <h2>Управление:</h2>
      <div class="controls">
        <button @click="switchAutoImport">Switch Auto Import</button>
        <button @click="toggleConditional">Toggle Conditional</button>
        <button @click="toggleOptional">Toggle Optional</button>
        <button @click="toggleComponent">Toggle Component</button>
        <button @click="addAutoItem">Add Auto Item</button>
      </div>
      
      <div class="state-info">
        <p><strong>Auto Import Component:</strong> {{ autoImportComponent }}</p>
        <p><strong>Lazy Component:</strong> {{ lazyComponent }}</p>
        <p><strong>Show Conditional:</strong> {{ showConditional }}</p>
        <p><strong>Show Optional:</strong> {{ showOptional }}</p>
        <p><strong>Is Toggled:</strong> {{ isToggled }}</p>
      </div>
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Состояние для автоимпортов
const autoImportComponent = ref('TestButton')
const lazyComponent = ref('UserCard')
const kebabComponent = ref('test-button')
const showConditional = ref(true)
const showOptional = ref(true)
const isToggled = ref(false)

// Данные для циклов
const autoItems = ref([
  { id: 1, name: 'Auto Item 1', type: 'standard' },
  { id: 2, name: 'Auto Item 2', type: 'lazy' },
  { id: 3, name: 'Auto Item 3', type: 'async' }
])

// Массивы компонентов для переключения
const autoComponents = ['TestButton', 'UserCard', 'BaseButton']
const lazyComponents = ['LazyTestButton', 'LazyUserCard', 'AsyncComponent']
const kebabComponents = ['test-button', 'user-card', 'base-button']

let autoIndex = 0
let lazyIndex = 0
let kebabIndex = 0

// Методы управления
const switchAutoImport = () => {
  autoIndex = (autoIndex + 1) % autoComponents.length
  autoImportComponent.value = autoComponents[autoIndex]
  
  lazyIndex = (lazyIndex + 1) % lazyComponents.length
  lazyComponent.value = lazyComponents[lazyIndex]
  
  kebabIndex = (kebabIndex + 1) % kebabComponents.length
  kebabComponent.value = kebabComponents[kebabIndex]
}

const toggleConditional = () => {
  showConditional.value = !showConditional.value
}

const toggleOptional = () => {
  showOptional.value = !showOptional.value
}

const toggleComponent = () => {
  isToggled.value = !isToggled.value
}

const addAutoItem = () => {
  const newId = autoItems.value.length + 1
  autoItems.value.push({
    id: newId,
    name: `Auto Item ${newId}`,
    type: ['standard', 'lazy', 'async'][Math.floor(Math.random() * 3)]
  })
}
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

.state-info {
  background: white;
  padding: 16px;
  border-radius: 4px;
  margin-top: 16px;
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