<template>
  <div>
    <!-- Автоимпортированные компоненты -->
    <TestButton />
    <UserCard />
    
    <!-- Компоненты из Options API -->
    <OptionsComponent />
    <LegacyWidget />
    
    <!-- Компоненты из Composition API setup -->
    <SetupComponent />
    <ModernWidget />
    
    <!-- Неизвестные компоненты -->
    <UnknownMixed />
    <MysteryComponent />
    
    <!-- Глобальные компоненты -->
    <GlobalMixed />
    <NuxtLayout />
    
    <!-- Динамические компоненты из разных источников -->
    <component :is="optionsComponent" />
    <component :is="setupComponent" />
    
    <!-- Компоненты с разными стилями именования -->
    <kebab-case-component />
    <PascalCaseComponent />
    <snake_case_component />
  </div>
</template>

<!-- Options API script -->
<script lang="ts">
// @ts-ignore
import OptionsComponent from './components/OptionsComponent.vue'
// @ts-ignore
import LegacyWidget from './components/LegacyWidget.vue'
import { ref } from 'vue'

export default {
  name: 'MixedScriptsComponent',
  
  components: {
    OptionsComponent,
    LegacyWidget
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
      legacyData: 'from options'
    }
  },
  
  methods: {
    optionsMethod() {
      return 'options api method'
    }
  }
}
</script>

<!-- Composition API script setup -->
<script setup lang="ts">
// @ts-ignore
import SetupComponent from './components/SetupComponent.vue'
// @ts-ignore
import { ModernWidget } from './components/modern'

// Setup переменные
const setupComponent = ref('UserCard')
const modernData = ref('from setup')

// Setup функции
const setupMethod = () => {
  return 'setup method'
}

// Props (дополнительные к Options API)
const setupProps = defineProps<{
  setupMode?: boolean
}>()

// Emits
const emit = defineEmits<{
  setupEvent: [data: string]
}>()
</script>