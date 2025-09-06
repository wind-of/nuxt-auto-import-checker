<template>
  <div>
    <!-- Nuxt встроенные глобальные компоненты -->
    <NuxtLink to="/about" />
    <NuxtImg src="/logo.png" />
    <NuxtPicture src="/hero.jpg" />
    <NuxtLayout name="default" />
    <NuxtPage />
    <NuxtLoadingIndicator />
    <NuxtRouteAnnouncer />
    <NuxtTime />
    
    <!-- Vue встроенные компоненты -->
    <Teleport to="body">
      <div>Teleported content</div>
    </Teleport>
    <Suspense>
      <AsyncComponent />
    </Suspense>
    <KeepAlive>
      <CachedComponent />
    </KeepAlive>
    <Transition name="fade">
      <TransitionComponent />
    </Transition>
    <TransitionGroup name="list" tag="ul">
      <li v-for="item in items" :key="item">{{ item }}</li>
    </TransitionGroup>
    
    <!-- Пользовательские глобальные компоненты -->
    <GlobalButton />
    <GlobalModal />
    <GlobalToast />
    
    <!-- Автоимпортированные компоненты -->
    <TestButton />
    <UserCard />
    
    <!-- Неизвестные компоненты -->
    <UnknownGlobal />
    <MissingGlobalComponent />
    
    <!-- Динамические глобальные компоненты -->
    <component :is="globalComponent" />
    <component :is="nuxtComponent" />
    
    <!-- Условные глобальные компоненты -->
    <ClientOnly>
      <GlobalClientComponent />
    </ClientOnly>
    <DevOnly>
      <GlobalDevComponent />
    </DevOnly>
    
    <!-- Компоненты с префиксами -->
    <AppHeader />
    <AppFooter />
    <BaseButton />
    <BaseInput />
    <IconArrow />
    <IconClose />
  </div>
</template>

<script setup lang="ts">
// Только переменные для динамических компонентов
const globalComponent = ref('GlobalButton')
const nuxtComponent = ref('NuxtLink')
const items = ref(['item1', 'item2', 'item3'])

// Никаких импортов - все компоненты должны быть глобальными или автоимпортированными
</script>