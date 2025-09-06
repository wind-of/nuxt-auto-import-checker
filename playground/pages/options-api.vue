<template>
  <div class="page">
    <h1>⚙️ Options API Components</h1>
    <p>Тестирование компонентов в классическом Options API</p>
    
    <div class="section">
      <h2>Автоимпортированные компоненты:</h2>
      <TestButton @click="handleClick">Options API Button</TestButton>
      <UserCard :name="currentUser.name" :email="currentUser.email" />
    </div>
    
    <div class="section">
      <h2>Локально зарегистрированные компоненты:</h2>
      <OptionsButton />
      <DataTable :data="tableData" />
      <FormInput v-model="inputValue" />
    </div>
    
    <div class="section">
      <h2>Неизвестные компоненты:</h2>
      <UnknownElement />
      <MissingWidget />
      <UndefinedComponent />
    </div>
    
    <div class="section">
      <h2>Глобальные компоненты:</h2>
      <GlobalWidget />
      <NuxtTime />
    </div>
    
    <div class="section">
      <h2>Динамические компоненты:</h2>
      <component :is="currentView">Dynamic View</component>
      <component :is="dynamicComponent" v-bind="componentProps" />
    </div>
    
    <div class="section">
      <h2>Условные компоненты:</h2>
      <ConditionalWidget v-if="showWidget" />
      <OptionalComponent v-show="isVisible" />
      <div class="controls">
        <button @click="toggleWidget">
          {{ showWidget ? 'Скрыть' : 'Показать' }} Widget
        </button>
        <button @click="isVisible = !isVisible">
          {{ isVisible ? 'Скрыть' : 'Показать' }} Optional
        </button>
      </div>
    </div>
    
    <div class="section">
      <h2>Компоненты в циклах:</h2>
      <ItemComponent 
        v-for="item in items" 
        :key="item.id" 
        :item="item" 
      />
    </div>
    
    <div class="section">
      <h2>Слоты и именованные слоты:</h2>
      <SlotComponent>
        <template #header>
          <HeaderComponent />
        </template>
        <template #default>
          <ContentComponent />
        </template>
        <template #footer>
          <FooterComponent />
        </template>
      </SlotComponent>
    </div>

    <div class="section">
      <h2>Текущие данные:</h2>
      <p><strong>Input Value:</strong> {{ inputValue || 'пусто' }}</p>
      <p><strong>Current View:</strong> {{ currentView }}</p>
      <p><strong>Show Widget:</strong> {{ showWidget }}</p>
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script lang="ts">
// Имитируем импорты (компоненты не существуют)
// import OptionsButton from './components/OptionsButton.vue'
// import DataTable from './components/DataTable.vue'
// import FormInput from './components/FormInput.vue'

export default {
  name: 'OptionsApiComponent',
  
  components: {
    // OptionsButton,
    // DataTable,
    // FormInput
  },
  
  props: {
    title: {
      type: String,
      default: 'Options API Test'
    },
    config: {
      type: Object,
      default: () => ({})
    }
  },
  
  data() {
    return {
      currentUser: {
        name: 'Jane Doe',
        email: 'jane@example.com'
      },
      tableData: [
        { id: 1, name: 'Item 1', value: 100 },
        { id: 2, name: 'Item 2', value: 200 }
      ],
      inputValue: '',
      currentView: 'TestButton',
      dynamicComponent: 'UserCard',
      showWidget: true,
      isVisible: false,
      items: [
        { id: 1, title: 'First Item' },
        { id: 2, title: 'Second Item' },
        { id: 3, title: 'Third Item' }
      ]
    }
  },
  
  computed: {
    componentProps() {
      return {
        name: this.currentUser.name,
        email: this.currentUser.email
      }
    }
  },
  
  methods: {
    handleClick() {
      this.$emit('button-click')
      console.log('Button clicked in Options API')
    },
    
    toggleWidget() {
      this.showWidget = !this.showWidget
    }
  },
  
  mounted() {
    console.log('Options API Component mounted')
  }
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