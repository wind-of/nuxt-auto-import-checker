<template>
  <nav class="navigation-menu">
    <ul>
      <li v-for="item in items" :key="item.path">
        <NuxtLink :to="item.path" class="nav-link">
          {{ item.label }}
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>

<script setup lang="ts">
interface NavItem {
  path: string
  label: string
}

defineProps<{
  items: NavItem[]
}>()
</script>

<style scoped>
.navigation-menu ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 16px;
}

.navigation-menu li {
  margin: 0;
}

.nav-link {
  text-decoration: none;
  color: #007acc;
  padding: 8px 12px;
  border-radius: 4px;
  transition: background-color 0.2s;
}

.nav-link:hover {
  background: #f0f8ff;
}

.nav-link.router-link-active {
  background: #007acc;
  color: white;
}
</style>