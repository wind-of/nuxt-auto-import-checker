<template>
  <div>
    <!-- Компоненты с необычными именами -->
    <Component1 />
    <Component_With_Underscores />
    <component-with-dashes />
    <ComponentWithVeryLongNameThatShouldStillWork />
    <A />
    <Z />
    
    <!-- Компоненты в условных блоках -->
    <template v-if="condition">
      <ConditionalComponent />
      <AnotherConditional />
    </template>
    
    <!-- Компоненты в циклах -->
    <template v-for="(item, index) in items" :key="index">
      <LoopComponent :item="item" />
      <IndexComponent :index="index" />
    </template>
    
    <!-- Компоненты в слотах -->
    <SlotWrapper>
      <template #header>
        <SlotHeaderComponent />
      </template>
      <template #content="{ data }">
        <SlotContentComponent :data="data" />
      </template>
      <template #footer>
        <SlotFooterComponent />
      </template>
    </SlotWrapper>
    
    <!-- Динамические компоненты с различными выражениями -->
    <component :is="simpleComponent" />
    <component :is="computedComponent" />
    <component :is="methodComponent()" />
    <component :is="condition ? ComponentA : ComponentB" />
    <component :is="`Component${suffix}`" />
    <component :is="components[currentIndex]" />
    
    <!-- Компоненты с v-bind -->
    <BoundComponent v-bind="componentProps" />
    <SpreadComponent v-bind="{ ...props, extra: true }" />
    
    <!-- Компоненты с директивами -->
    <DirectiveComponent v-show="visible" />
    <ModelComponent v-model="value" />
    <CustomDirectiveComponent v-custom-directive />
    
    <!-- Компоненты с событиями -->
    <EventComponent @click="handleClick" @custom-event="handleCustom" />
    
    <!-- Компоненты с ref -->
    <RefComponent ref="componentRef" />
    
    <!-- Самозакрывающиеся и обычные теги -->
    <SelfClosing />
    <NotSelfClosing></NotSelfClosing>
    <WithContent>Some content</WithContent>
    
    <!-- Вложенные компоненты -->
    <OuterComponent>
      <InnerComponent>
        <DeepComponent />
      </InnerComponent>
    </OuterComponent>
    
    <!-- Компоненты с комментариями -->
    <!-- <CommentedComponent /> -->
    <ActiveComponent /> <!-- inline comment -->
    
    <!-- Компоненты в строковых литералах (не должны обнаруживаться) -->
    <div>{{ 'This is not a <FakeComponent />' }}</div>
    
    <!-- HTML теги с похожими именами -->
    <data value="123" />
    <time datetime="2023-01-01" />
    <output for="input1" />
    
    <!-- Неизвестные компоненты -->
    <UnknownEdgeCase />
    <MissingEdgeComponent />
    <UndefinedEdgeWidget />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Переменные для динамических компонентов
const simpleComponent = ref('TestButton')
const suffix = ref('Dynamic')
const currentIndex = ref(0)
const condition = ref(true)
const visible = ref(true)
const value = ref('')

// Данные
const items = ref([
  { id: 1, name: 'Item 1' },
  { id: 2, name: 'Item 2' }
])

const components = ref(['ComponentA', 'ComponentB', 'ComponentC'])

const componentProps = ref({
  title: 'Test',
  active: true
})

// Вычисляемые свойства
const computedComponent = computed(() => {
  return condition.value ? 'TestButton' : 'UserCard'
})

// Методы
const methodComponent = () => {
  return 'DynamicComponent'
}

const handleClick = () => {
  console.log('clicked')
}

const handleCustom = (event: any) => {
  console.log('custom event', event)
}

// Refs
const componentRef = ref(null)
</script>