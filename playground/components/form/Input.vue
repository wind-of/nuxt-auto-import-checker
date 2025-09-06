<template>
  <input 
    class="form-input" 
    v-model="modelValue"
    v-bind="$attrs"
  />
</template>

<script setup lang="ts">
const modelValue = defineModel()
</script>

<style scoped>
.form-input {
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  width: 100%;
  max-width: 300px;
}
</style>