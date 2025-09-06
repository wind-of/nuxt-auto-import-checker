<template>
  <div>
    <!-- Автоимпортированные компоненты -->
    <TestButton @click="handleClick" />
    <UserCard :user="currentUser" />
    
    <!-- Локально зарегистрированные компоненты -->
    <OptionsButton />
    <DataTable :data="tableData" />
    <FormInput v-model="inputValue" />
    
    <!-- Неизвестные компоненты -->
    <UnknownElement />
    <MissingWidget />
    <UndefinedComponent />
    
    <!-- Глобальные компоненты -->
    <GlobalWidget />
    <NuxtTime />
    
    <!-- Динамические компоненты -->
    <component :is="currentView" />
    <component :is="dynamicComponent" :props="componentProps" />
    
    <!-- Условные компоненты -->
    <ConditionalWidget v-if="showWidget" />
    <OptionalComponent v-show="isVisible" />
    
    <!-- Компоненты в циклах -->
    <ItemComponent 
      v-for="item in items" 
      :key="item.id" 
      :item="item" 
    />
    
    <!-- Слоты и именованные слоты -->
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
</template>

<script lang="ts">
// @ts-ignore
import OptionsButton from './components/OptionsButton.vue'
// @ts-ignore
import DataTable from './components/DataTable.vue'
// @ts-ignore
import FormInput from './components/FormInput.vue'

export default {
  name: 'OptionsApiComponent',
  
  components: {
    OptionsButton,
    DataTable,
    FormInput
  },
  
  props: {
    title: {
      type: String,
      required: true
    },
    config: {
      type: Object,
      default: () => ({})
    }
  },
  
  data() {
    return {
      currentUser: {
        name: 'Jane',
        email: 'jane@example.com'
      },
      tableData: [
        { id: 1, name: 'Item 1' },
        { id: 2, name: 'Item 2' }
      ],
      inputValue: '',
      currentView: 'TestButton',
      dynamicComponent: 'UserCard',
      showWidget: true,
      isVisible: false,
      items: [
        { id: 1, title: 'First' },
        { id: 2, title: 'Second' }
      ]
    }
  },
  
  computed: {
    componentProps() {
      return {
        user: this.currentUser
      }
    }
  },
  
  methods: {
    handleClick() {
      this.$emit('button-click')
    },
    
    toggleWidget() {
      this.showWidget = !this.showWidget
    }
  },
  
  mounted() {
    console.log('Component mounted')
  }
}
</script>