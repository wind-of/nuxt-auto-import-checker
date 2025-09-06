<template>
  <div class="container">
    <h1>🧪 Component Checker Playground</h1>
    <p>Тестирование модуля на реальном Nuxt приложении</p>
    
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

    <div class="basic-test">
      <h2>Базовый тест:</h2>
      
      <!-- Автоимпортированные компоненты -->
      <TestButton>Автоимпортированная кнопка</TestButton>
      <UserCard name="John Doe" email="john@example.com" />
      
      <!-- Неизвестный компонент (должен показать предупреждение) -->
      <UnknownComponent />
      
      <!-- Nuxt встроенные компоненты -->
      <NuxtRouteAnnouncer />
    </div>
  </div>
</template>

<style scoped>
.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.navigation ul {
  list-style: none;
  padding: 0;
}

.navigation li {
  margin: 8px 0;
}

.navigation a {
  color: #007acc;
  text-decoration: none;
  padding: 8px 12px;
  border: 1px solid #007acc;
  border-radius: 4px;
  display: inline-block;
}

.navigation a:hover {
  background: #007acc;
  color: white;
}

.basic-test {
  margin-top: 40px;
  padding: 20px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>