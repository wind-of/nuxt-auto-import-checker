<template>
  <button class="base-button">
    <slot />
  </button>
</template>

<style scoped>
.base-button {
  padding: 8px 16px;
  background: #28a745;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>