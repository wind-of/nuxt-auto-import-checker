<template>
  <div>
    <!-- Автоимпортированные компоненты -->
    <TestButton />
    <UserCard name="John" />
    
    <!-- Импортированные компоненты -->
    <ImportedButton />
    <CustomIcon />
    
    <!-- Неизвестные компоненты -->
    <UnknownComponent />
    <MissingWidget />
    
    <!-- Глобально зарегистрированные -->
    <GlobalComponent />
    <NuxtLink to="/" />
    
    <!-- Динамические компоненты -->
    <component :is="currentComponent" />
    <component :is="dynamicWidget" />
    
    <!-- HTML теги (должны игнорироваться) -->
    <div>
      <p>Text</p>
      <button>Click</button>
    </div>
    
    <!-- Kebab-case компоненты -->
    <test-button />
    <user-card />
    <imported-button />
  </div>
</template>

<script setup lang="ts">
import ImportedButton from './components/ImportedButton.vue'
import { CustomIcon } from './components/icons'
import type { Component } from 'vue'

// Переменные для динамических компонентов
const currentComponent = ref('TestButton')
const dynamicWidget = ref('UserCard')

// Props
const props = defineProps<{
  title: string
  count: number
  isVisible?: boolean
}>()

// Emits
const emit = defineEmits<{
  click: [id: string]
  update: [value: number]
}>()

// Другие переменные
const message = ref('Hello')
const items = reactive([1, 2, 3])
</script>