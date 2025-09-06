<template>
  <div>
    <!-- Стандартные автоимпортированные компоненты -->
    <TestButton />
    <UserCard />
    <ProductCard />
    <NavigationMenu />
    
    <!-- Компоненты из подпапок (автоимпорт с префиксами) -->
    <FormInput />
    <FormButton />
    <FormSelect />
    <ModalDialog />
    <ModalConfirm />
    <CardHeader />
    <CardBody />
    <CardFooter />
    
    <!-- Компоненты с индексными файлами -->
    <IconHome />
    <IconUser />
    <IconSettings />
    <ButtonPrimary />
    <ButtonSecondary />
    
    <!-- Lazy/Async автоимпортированные компоненты -->
    <LazyHeavyComponent />
    <LazyDataTable />
    <AsyncChart />
    
    <!-- Компоненты в kebab-case -->
    <test-button />
    <user-card />
    <product-card />
    <navigation-menu />
    
    <!-- Смешанные стили именования -->
    <TestButton />
    <test-button />
    <TEST-BUTTON />
    
    <!-- Неизвестные компоненты (не автоимпортированные) -->
    <UnknownAutoImport />
    <MissingAutoComponent />
    <NotFoundWidget />
    
    <!-- Динамические автоимпортированные компоненты -->
    <component :is="autoImportedComponent" />
    <component :is="dynamicAutoImport" />
    
    <!-- Условные автоимпортированные компоненты -->
    <TestButton v-if="showButton" />
    <UserCard v-else />
    
    <!-- Автоимпортированные компоненты в циклах -->
    <ProductCard 
      v-for="product in products" 
      :key="product.id" 
      :product="product" 
    />
    
    <!-- Автоимпортированные компоненты с слотами -->
    <ModalDialog>
      <template #header>
        <CardHeader title="Modal Title" />
      </template>
      <template #body>
        <FormInput v-model="inputValue" />
        <FormButton @click="submit">Submit</FormButton>
      </template>
    </ModalDialog>
    
    <!-- Вложенные автоимпортированные компоненты -->
    <NavigationMenu>
      <UserCard :user="currentUser">
        <ButtonPrimary>Profile</ButtonPrimary>
      </UserCard>
    </NavigationMenu>
  </div>
</template>

<script setup lang="ts">
// Никаких импортов - все компоненты автоимпортированные
const autoImportedComponent = ref('TestButton')
const dynamicAutoImport = ref('UserCard')
const showButton = ref(true)
const inputValue = ref('')

const products = ref([
  { id: 1, name: 'Product 1', price: 100 },
  { id: 2, name: 'Product 2', price: 200 }
])

const currentUser = ref({
  name: 'John Doe',
  avatar: '/avatar.jpg'
})

const submit = () => {
  console.log('Form submitted')
}
</script>