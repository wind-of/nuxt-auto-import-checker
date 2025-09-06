<template>
  <button class="test-button">
    <slot />
  </button>
</template>

<style scoped>
.test-button {
  padding: 8px 16px;
  background: #007acc;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>