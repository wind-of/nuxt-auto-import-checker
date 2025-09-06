<template>
  <button class="imported-button">
    <slot>Imported Button</slot>
  </button>
</template>

<style scoped>
.imported-button {
  padding: 8px 16px;
  background: #17a2b8;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>