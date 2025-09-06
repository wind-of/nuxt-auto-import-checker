<template>
  <div class="product-card">
    <div class="product-image">
      <img :src="product.image || '/placeholder.jpg'" :alt="product.name" />
    </div>
    <div class="product-info">
      <h3>{{ product.name }}</h3>
      <p class="product-price">${{ product.price }}</p>
      <p class="product-description">{{ product.description }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Product {
  name: string
  price: number
  description?: string
  image?: string
}

defineProps<{
  product: Product
}>()
</script>

<style scoped>
.product-card {
  border: 1px solid #ddd;
  border-radius: 8px;
  overflow: hidden;
  background: white;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.product-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-info {
  padding: 16px;
}

.product-info h3 {
  margin: 0 0 8px 0;
  color: #333;
}

.product-price {
  font-size: 18px;
  font-weight: bold;
  color: #28a745;
  margin: 8px 0;
}

.product-description {
  color: #666;
  margin: 0;
}
</style>