<template>
  <div class="page">
    <h1>🎯 Edge Cases</h1>
    <p>Тестирование необычных случаев использования компонентов</p>
    
    <div class="section">
      <h2>Необычные имена компонентов:</h2>
      <A />
      <Z />
      <Component1 />
      <Component2 />
      <Component123 />
    </div>
    
    <div class="section">
      <h2>Компоненты с подчеркиваниями:</h2>
      <Component_With_Underscores />
      <My_Custom_Component />
      <Test_Button_Component />
      <User_Profile_Card />
    </div>
    
    <div class="section">
      <h2>Сложные динамические выражения:</h2>
      <component :is="getComponentName()" />
      <component :is="components[currentIndex]" />
      <component :is="condition ? 'TestButton' : 'UserCard'" />
      <component :is="`${prefix}Component`" />
      <component :is="computedComponent" />
    </div>
    
    <div class="section">
      <h2>Вложенные компоненты:</h2>
      <OuterComponent>
        <InnerComponent>
          <DeepComponent>
            <VeryDeepComponent />
          </DeepComponent>
        </InnerComponent>
      </OuterComponent>
    </div>
    
    <div class="section">
      <h2>Компоненты в сложных условиях:</h2>
      <ComplexConditional v-if="showComplex && isEnabled && !isHidden" />
      <MultiCondition v-show="(count > 0) && (status === 'active')" />
      <NestedCondition v-if="user && user.permissions && user.permissions.canView" />
    </div>
    
    <div class="section">
      <h2>Компоненты с необычными атрибутами:</h2>
      <WeirdAttributes 
        :some-prop="complexObject.nested.value"
        @custom:event="handleCustomEvent"
        v-bind="dynamicProps"
        v-on="eventHandlers"
      />
      <DynamicAttributes v-bind="moreProps" />
    </div>
    
    <div class="section">
      <h2>Самозакрывающиеся и обычные теги:</h2>
      <SelfClosing />
      <SelfClosing/>
      <RegularTag></RegularTag>
      <EmptyTag>
      </EmptyTag>
    </div>

    <div class="section">
      <h2>Управление состоянием:</h2>
      <div class="controls">
        <button @click="toggleComplex">Toggle Complex</button>
        <button @click="switchComponent">Switch Component</button>
        <button @click="incrementCount">Count: {{ count }}</button>
        <button @click="toggleStatus">Status: {{ status }}</button>
      </div>
      
      <div class="state-info">
        <p><strong>Current Component:</strong> {{ computedComponent }}</p>
        <p><strong>Show Complex:</strong> {{ showComplex }}</p>
        <p><strong>Is Enabled:</strong> {{ isEnabled }}</p>
        <p><strong>Current Index:</strong> {{ currentIndex }}</p>
      </div>
    </div>

    <div class="back-link">
      <NuxtLink to="/">← Назад к главной</NuxtLink>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, reactive, ref } from 'vue'

// Состояние для тестирования
const showComplex = ref(true)
const isEnabled = ref(true)
const isHidden = ref(false)
const count = ref(5)
const status = ref('active')
const currentIndex = ref(0)
const prefix = ref('Test')

// Массив компонентов
const components = ['TestButton', 'UserCard', 'div']

// Сложный объект для тестирования
const complexObject = reactive({
  nested: {
    value: 'complex value'
  }
})

const user = reactive({
  permissions: {
    canView: true
  }
})

// Динамические пропсы
const dynamicProps = reactive({
  title: 'Dynamic Title',
  active: true
})

const moreProps = reactive({
  extra: 'Extra Prop'
})

// Обработчики событий
const eventHandlers = {
  click: () => console.log('Dynamic click'),
  hover: () => console.log('Dynamic hover')
}

// Вычисляемые свойства
const computedComponent = computed(() => {
  return components[currentIndex.value]
})

// Методы
const getComponentName = () => {
  return Math.random() > 0.5 ? 'TestButton' : 'UserCard'
}

const toggleComplex = () => {
  showComplex.value = !showComplex.value
}

const switchComponent = () => {
  currentIndex.value = (currentIndex.value + 1) % components.length
}

const incrementCount = () => {
  count.value++
}

const toggleStatus = () => {
  status.value = status.value === 'active' ? 'inactive' : 'active'
}

const handleCustomEvent = (data: any) => {
  console.log('Custom event:', data)
}

// Условие для сложной логики
const condition = computed(() => Math.random() > 0.5)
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