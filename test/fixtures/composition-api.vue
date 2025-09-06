<template>
  <div>
    <!-- Автоимпортированные компоненты -->
    <TestButton />
    <UserCard :user="user" />
    
    <!-- Локально зарегистрированные компоненты -->
    <LocalButton />
    <CustomModal />
    
    <!-- Компоненты из setup return -->
    <SetupComponent />
    <DynamicComponent />
    
    <!-- Неизвестные компоненты -->
    <UnknownWidget />
    <MissingComponent />
    
    <!-- Глобальные компоненты -->
    <GlobalButton />
    <NuxtImg src="/image.jpg" />
    
    <!-- Динамические компоненты -->
    <component :is="selectedComponent" />
    <component :is="modalComponent" />
    
    <!-- Условные компоненты -->
    <ConditionalComponent v-if="showComponent" />
    
    <!-- Компоненты в циклах -->
    <ListItem v-for="item in items" :key="item.id" />
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, reactive, computed } from 'vue'
import LocalButton from './components/LocalButton.vue'
import { CustomModal } from './components/modals'

export default defineComponent({
  name: 'CompositionApiComponent',
  
  components: {
    LocalButton,
    CustomModal
  },
  
  props: {
    title: {
      type: String,
      required: true
    },
    items: {
      type: Array,
      default: () => []
    }
  },
  
  setup(props, { emit }) {
    // Импорты внутри setup
    const SetupComponent = defineAsyncComponent(() => import('./SetupComponent.vue'))
    const DynamicComponent = ref(null)
    
    // Состояние
    const user = reactive({
      name: 'John',
      age: 30
    })
    
    const selectedComponent = ref('TestButton')
    const modalComponent = ref('CustomModal')
    const showComponent = ref(true)
    
    // Вычисляемые свойства
    const computedValue = computed(() => props.title.toUpperCase())
    
    // Методы
    const handleClick = () => {
      emit('click')
    }
    
    return {
      // Компоненты
      SetupComponent,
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