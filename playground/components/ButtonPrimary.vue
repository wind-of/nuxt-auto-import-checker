<template>
  <button class="button-primary" @click="$emit('click')">
    <slot>Primary Button</slot>
  </button>
</template>

<script setup lang="ts">
defineEmits<{
  click: []
}>()
</script>

<style scoped>
.button-primary {
  padding: 12px 24px;
  background: linear-gradient(135deg, #007acc, #0056b3);
  color: white;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2px 4px rgba(0, 122, 204, 0.3);
}

.button-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 122, 204, 0.4);
}

.button-primary:active {
  transform: translateY(0);
}
</style>