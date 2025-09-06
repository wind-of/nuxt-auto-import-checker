<template>
  <div class="page">
    <h1>🎯 Composition API Components</h1>
    <p>Тестирование компонентов в Composition API с defineComponent</p>
    
    <div class="section">
      <h2>Автоимпортированные компоненты:</h2>
      <TestButton>Composition API Button</TestButton>
      <UserCard :name="user.name" :email="user.email" />
    </div>
    
    <div class="section">
      <h2>Локально зарегистрированные компоненты:</h2>
      <!-- Эти компоненты будут показаны как неизвестные -->
      <LocalButton />
      <CustomModal />
    </div>
    
    <div class="section">
      <h2>Компоненты из setup return:</h2>
      <SetupComponent />
      <DynamicComponent />
    </div>
    
    <div class="section">
      <h2>Неизвестные компоненты:</h2>
      <UnknownWidget />
      <MissingComponent />
    </div>
    
    <div class="section">
      <h2>Глобальные компоненты:</h2>
      <GlobalButton />
      <NuxtImg src="/favicon.ico" alt="Test image" />
    </div>
    
    <div class="section">
      <h2>Динамические компоненты:</h2>
      <component :is="selectedComponent">Dynamic Content</component>
      <component :is="modalComponent" />
    </div>
    
    <div class="section">
      <h2>Условные компоненты:</h2>
      <ConditionalComponent v-if="showComponent" />
      <button @click="showComponent = !showComponent">
        {{ showComponent ? 'Скрыть' : 'Показать' }} компонент
      </button>
    </div>
    
    <div class="section">
      <h2>Компоненты в циклах:</h2>
      <ListItem v-for="item in items" :key="item.id" :item="item" />
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive, computed } from 'vue'
// Имитируем импорты (компоненты не существуют)
// import LocalButton from './components/LocalButton.vue'
// import { CustomModal } from './components/modals'

export default defineComponent({
  name: 'CompositionApiComponent',
  
  // Локальная регистрация компонентов
  components: {
    // LocalButton,
    // CustomModal
  },
  
  props: {
    title: {
      type: String,
      default: 'Composition API Test'
    },
    items: {
      type: Array as () => { id: number; name: string }[],
      default: () => [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' },
        { id: 3, name: 'Item 3' }
      ]
    }
  },
  
  setup(props, { emit }) {
    // Компоненты внутри setup
    // const SetupComponent = defineAsyncComponent(() => import('./SetupComponent.vue'))
    const DynamicComponent = ref(null)
    
    // Состояние
    const user = reactive({
      name: 'John Doe',
      email: 'john@example.com'
    })
    
    const selectedComponent = ref('TestButton')
    const modalComponent = ref('UserCard')
    const showComponent = ref(true)
    
    // Вычисляемые свойства
    const computedValue = computed(() => props.title.toUpperCase())
    
    // Методы
    const handleClick = () => {
      emit('click')
    }
    
    return {
      // Компоненты (будут показаны как неизвестные)
      SetupComponent: 'div', // Заглушка
      DynamicComponent,
      
      // Данные
      user,
      selectedComponent,
      modalComponent,
      showComponent,
      computedValue,
      
      // Методы
      handleClick
    }
  }
})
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

button {
  padding: 8px 16px;
  background: #007acc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  margin: 8px 0;
}

button:hover {
  background: #005a9e;
}
</style>