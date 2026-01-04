<template>
  <div class="card h-100">
    <img :src="product.image" class="card-img-top" alt="Termék képe" />

    <div class="card-body d-flex flex-column">
      <h5 class="card-title">{{ product.name }}</h5>
      <p class="card-text">{{ product.price }} Ft</p>

      <p v-if="product.stock > 0">Raktáron: {{ product.stock }} db</p>
      <p v-else class="text-danger">Nincs készleten</p>

      <button
        class="btn btn-primary mt-auto"
        :disabled="product.stock === 0"
        @click="store.addToCart(product.id)"
      >
        Kosárba
      </button>
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from "../stores/productstore";
defineProps({ product: Object });

const store = useProductStore();
</script>
