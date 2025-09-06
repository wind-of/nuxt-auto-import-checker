<template>
  <div class="page">
    <h1>🌍 Global Components</h1>
    <p>Тестирование глобальных компонентов Nuxt и Vue</p>
    
    <div class="section">
      <h2>Nuxt встроенные компоненты:</h2>
      <NuxtLink to="/">Home Link</NuxtLink>
      <NuxtImg src="/favicon.ico" alt="Nuxt Image" />
      <NuxtRouteAnnouncer />
      <NuxtLayout />
      <NuxtPage />
      <NuxtTime />
    </div>
    
    <div class="section">
      <h2>Vue встроенные компоненты:</h2>
      <component :is="dynamicComponent">Dynamic Component</component>
      <Transition name="fade">
        <div v-if="showTransition" key="transition">Transition Content</div>
      </Transition>
      <TransitionGroup name="list" tag="ul">
        <li v-for="item in items" :key="item.id">{{ item.name }}</li>
      </TransitionGroup>
      <Teleport to="body">
        <div class="teleported">Teleported Content</div>
      </Teleport>
      <Suspense>
        <template #default>
          <AsyncComponent />
        </template>
        <template #fallback>
          <div>Loading async component...</div>
        </template>
      </Suspense>
    </div>
    
    <div class="section">
      <h2>Пользовательские глобальные компоненты:</h2>
      <GlobalButton />
      <GlobalModal />
      <GlobalWidget />
      <AppHeader />
      <AppFooter />
    </div>
    
    <div class="section">
      <h2>Автоимпортированные компоненты:</h2>
      <TestButton>Global Test</TestButton>
      <UserCard name="Global User" email="global@example.com" />
    </div>

    <div class="section">
      <h2>Управление:</h2>
      <div class="controls">
        <button @click="showTransition = !showTransition">
          {{ showTransition ? 'Скрыть' : 'Показать' }} Transition
        </button>
        <button @click="switchDynamic">Switch Dynamic Component</button>
        <button @click="addItem">Add Item</button>
      </div>
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, defineAsyncComponent } from 'vue'

const dynamicComponent = ref('TestButton')
const showTransition = ref(true)
const items = ref([
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' },
  { id: 3, name: 'Item 3' }
])

const switchDynamic = () => {
  dynamicComponent.value = dynamicComponent.value === 'TestButton' ? 'UserCard' : 'TestButton'
}

const addItem = () => {
  const newId = items.value.length + 1
  items.value.push({ id: newId, name: `Item ${newId}` })
}

// Заглушка для AsyncComponent
const AsyncComponent = defineAsyncComponent(() => 
  Promise.resolve({ template: '<div>Async Component Loaded!</div>' })
)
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

.teleported {
  position: fixed;
  top: 10px;
  right: 10px;
  background: #007acc;
  color: white;
  padding: 8px 12px;
  border-radius: 4px;
  z-index: 1000;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s ease;
}

.fade-enter-from, .fade-leave-to {
  opacity: 0;
}

.list-enter-active, .list-leave-active {
  transition: all 0.5s ease;
}

.list-enter-from, .list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

ul {
  list-style: none;
  padding: 0;
}

li {
  padding: 8px;
  margin: 4px 0;
  background: white;
  border-radius: 4px;
}
</style>