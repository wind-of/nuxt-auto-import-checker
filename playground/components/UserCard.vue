<template>
  <div class="user-card">
    <h3>{{ name }}</h3>
    <p>{{ email }}</p>
  </div>
</template>

<script setup lang="ts">
interface Props {
  name: string
  email: string
}

defineProps<Props>()
</script>

<style scoped>
.user-card {
  border: 1px solid #ddd;
  padding: 16px;
  border-radius: 8px;
  margin: 8px 0;
}
</style>