<template>
  <button class="local-button">
    <slot>Local Button</slot>
  </button>
</template>

<style scoped>
.local-button {
  padding: 8px 16px;
  background: #6f42c1;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>