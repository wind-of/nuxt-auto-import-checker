<template>
  <div>
    <h1>Component Checker Test</h1>
    
    <!-- Автоимпортированные компоненты -->
    <TestButton>Автоимпортированная кнопка</TestButton>
    <UserCard name="John Doe" email="john@example.com" />
    
    <!-- Неизвестный компонент (должен показать предупреждение) -->
    <UnknownComponent />
    
    <!-- Динамический компонент -->
    <component :is="dynamicComponent" />
    
    <NuxtRouteAnnouncer />
  </div>
</template>

<script setup>
const dynamicComponent = 'TestButton'
</script>
