<template>
  <button class="button-secondary" @click="$emit('click')">
    <slot>Secondary Button</slot>
  </button>
</template>

<script setup lang="ts">
defineEmits<{
  click: []
}>()
</script>

<style scoped>
.button-secondary {
  padding: 12px 24px;
  background: transparent;
  color: #007acc;
  border: 2px solid #007acc;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.button-secondary:hover {
  background: #007acc;
  color: white;
  transform: translateY(-1px);
  box-shadow: 0 2px 4px rgba(0, 122, 204, 0.3);
}

.button-secondary:active {
  transform: translateY(0);
}
</style>