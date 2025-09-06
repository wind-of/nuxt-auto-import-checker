<template>
  <button class="lazy-button">
    <slot>Lazy Test Button</slot>
  </button>
</template>

<style scoped>
.lazy-button {
  padding: 8px 16px;
  background: #ffc107;
  color: #212529;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>