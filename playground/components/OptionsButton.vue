<template>
  <button class="options-button" @click="handleClick">
    <slot>Options Button</slot>
  </button>
</template>

<script lang="ts">
export default {
  name: 'OptionsButton',
  
  props: {
    variant: {
      type: String,
      default: 'primary'
    }
  },
  
  methods: {
    handleClick() {
      this.$emit('click')
    }
  }
}
</script>

<style scoped>
.options-button {
  padding: 8px 16px;
  background: #fd7e14;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>