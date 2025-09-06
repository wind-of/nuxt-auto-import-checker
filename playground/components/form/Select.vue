<template>
  <div class="form-select-wrapper">
    <label v-if="label" :for="selectId" class="select-label">{{ label }}</label>
    <select 
      :id="selectId"
      class="form-select" 
      v-model="modelValue"
    >
      <option v-if="placeholder" value="" disabled>{{ placeholder }}</option>
      <option 
        v-for="option in options" 
        :key="option.value" 
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
  </div>
</template>

<script setup lang="ts">
interface Option {
  value: string | number
  label: string
}

defineProps<{
  options: Option[]
  label?: string
  placeholder?: string
}>()
const modelValue = defineModel()

const selectId = `select-${Math.random().toString(36).substr(2, 9)}`
</script>

<style scoped>
.form-select-wrapper {
  margin-bottom: 16px;
}

.select-label {
  display: block;
  margin-bottom: 4px;
  font-weight: 500;
  color: #333;
}

.form-select {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  background: white;
}

.form-select:focus {
  outline: none;
  border-color: #007acc;
  box-shadow: 0 0 0 2px rgba(0, 122, 204, 0.2);
}
</style>