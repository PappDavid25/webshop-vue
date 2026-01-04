<template>
  <div class="row g-3">
    <div class="col-md-4" v-for="p in store.products" :key="p.id">
      <ProductCard :product="p" />
    </div>
  </div>

  <div id="toast" class="toast position-fixed bottom-0 end-0 m-3" role="alert">
    <div class="toast-body bg-success text-white">
      A termék bekerült a kosárba!
    </div>
  </div>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";
import ProductCard from "../components/ProductCard.vue";
const store = useProductStore();
</script>
