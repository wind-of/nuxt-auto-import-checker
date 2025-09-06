<template>
  <div class="container">
    <h1>🧪 Component Checker Playground</h1>
    <p>Тестирование модуля на реальном Nuxt приложении с компонентами из fixtures</p>
    
    <div class="navigation">
      <h2>Примеры из fixtures:</h2>
      <ul>
        <li><NuxtLink to="/script-setup">Script Setup Components</NuxtLink></li>
        <li><NuxtLink to="/composition-api">Composition API</NuxtLink></li>
        <li><NuxtLink to="/options-api">Options API</NuxtLink></li>
        <li><NuxtLink to="/mixed-scripts">Mixed Scripts</NuxtLink></li>
        <li><NuxtLink to="/global-components">Global Components</NuxtLink></li>
        <li><NuxtLink to="/edge-cases">Edge Cases</NuxtLink></li>
        <li><NuxtLink to="/auto-imports">Auto Imports</NuxtLink></li>
      </ul>
    </div>

    <div class="test-section">
      <h2>🔧 Автоимпортированные компоненты:</h2>
      <div class="component-grid">
        <TestButton>Автоимпортированная кнопка</TestButton>
        <UserCard name="John Doe" email="john@example.com" />
        <ImportedButton>Imported Button</ImportedButton>
        <LocalButton>Local Button</LocalButton>
        <OptionsButton>Options Button</OptionsButton>
        <ProductCard :product="{ name: 'Test Product', price: 99.99, description: 'Test description' }" />
      </div>
    </div>

    <div class="test-section">
      <h2>📋 Компоненты форм:</h2>
      <div class="form-components">
        <FormInput v-model="testInput" label="Test Input" placeholder="Enter text..." />
        <FormButton variant="primary" @click="handleFormSubmit">Form Button</FormButton>
        <FormSelect 
          v-model="selectedOption" 
          :options="selectOptions" 
          label="Select Option"
          placeholder="Choose option..."
        />
      </div>
    </div>

    <div class="test-section">
      <h2>🎯 Edge Cases:</h2>
      <div class="edge-cases">
        <A />
        <Z />
        <Component1 />
        <Component_With_Underscores />
      </div>
    </div>

    <div class="test-section">
      <h2>🃏 Карточки и модальные окна:</h2>
      <div class="card-components">
        <UiCard title="UI Card">
          <CardHeader title="Card Header">
            <template #actions>
              <ButtonPrimary @click="showModal = true">Open Modal</ButtonPrimary>
            </template>
          </CardHeader>
          <CardBody>
            <p>This is card body content</p>
          </CardBody>
          <CardFooter>
            <ButtonSecondary>Cancel</ButtonSecondary>
            <ButtonPrimary>Save</ButtonPrimary>
          </CardFooter>
        </UiCard>
      </div>
    </div>

    <div class="test-section">
      <h2>🔗 Навигация и иконки:</h2>
      <NavigationMenu :items="navItems" />
      <div class="icons">
        <IconHome /> Home
        <IconUser /> User  
        <IconSettings /> Settings
        <CustomIcon />
      </div>
    </div>

    <div class="test-section">
      <h2>📊 Таблица данных:</h2>
      <DataTable :data="tableData" :columns="['id', 'name', 'email']" />
    </div>

    <div class="test-section">
      <h2>⚠️ Неизвестные компоненты:</h2>
      <div class="unknown-components">
        <UnknownComponent />
        <MissingWidget />
        <NonExistentComponent />
      </div>
    </div>

    <div class="test-section">
      <h2>🔄 Динамические компоненты:</h2>
      <div class="dynamic-components">
        <component :is="dynamicComponent" />
        <button @click="switchDynamic">Switch: {{ dynamicComponent }}</button>
      </div>
    </div>

    <!-- Modal -->
    <ModalDialog :visible="showModal" title="Test Modal" @close="showModal = false">
      <p>This is a test modal dialog</p>
      <template #footer>
        <ButtonSecondary @click="showModal = false">Close</ButtonSecondary>
      </template>
    </ModalDialog>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// Reactive data
const testInput = ref('')
const selectedOption = ref('')
const showModal = ref(false)
const dynamicComponent = ref('TestButton')

// Options for select
const selectOptions = [
  { value: 'option1', label: 'Option 1' },
  { value: 'option2', label: 'Option 2' },
  { value: 'option3', label: 'Option 3' }
]

// Navigation items
const navItems = [
  { path: '/', label: 'Home' },
  { path: '/script-setup', label: 'Script Setup' },
  { path: '/composition-api', label: 'Composition API' },
  { path: '/options-api', label: 'Options API' }
]

// Table data
const tableData = [
  { id: 1, name: 'John Doe', email: 'john@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
]

// Methods
const handleFormSubmit = () => {
  console.log('Form submitted:', { testInput: testInput.value, selectedOption: selectedOption.value })
}

const switchDynamic = () => {
  const components = ['TestButton', 'UserCard', 'ButtonPrimary']
  const currentIndex = components.indexOf(dynamicComponent.value)
  const nextIndex = (currentIndex + 1) % components.length
  dynamicComponent.value = components[nextIndex]
}
</script>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.navigation ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.navigation li {
  margin: 0;
}

.navigation a {
  color: #007acc;
  text-decoration: none;
  padding: 8px 12px;
  border: 1px solid #007acc;
  border-radius: 4px;
  display: inline-block;
  transition: all 0.2s;
}

.navigation a:hover {
  background: #007acc;
  color: white;
}

.test-section {
  margin: 40px 0;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
  background: #f9f9f9;
}

.test-section h2 {
  margin-top: 0;
  color: #333;
}

.component-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
  margin: 16px 0;
}

.form-components {
  display: flex;
  flex-direction: column;
  gap: 16px;
  max-width: 400px;
}

.edge-cases {
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
}

.card-components {
  max-width: 500px;
}

.icons {
  display: flex;
  gap: 16px;
  align-items: center;
  margin: 16px 0;
}

.unknown-components {
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
}

.dynamic-components {
  display: flex;
  gap: 16px;
  align-items: center;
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