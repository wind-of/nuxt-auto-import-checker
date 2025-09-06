<template>
  <div class="card-header">
    <h3 v-if="title" class="card-title">{{ title }}</h3>
    <slot />
    <div v-if="$slots.actions" class="card-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  title?: string
}>()
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  border-bottom: 1px solid #eee;
  background: #f8f9fa;
}

.card-title {
  margin: 0;
  color: #333;
  font-size: 18px;
}

.card-actions {
  display: flex;
  gap: 8px;
}
</style>