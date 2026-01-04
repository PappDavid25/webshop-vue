<template>
  <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
    <div class="container">
      <RouterLink class="navbar-brand" to="/">Webshop</RouterLink>

      <div class="navbar-nav">
        <RouterLink class="nav-link" to="/">Termékek</RouterLink>
        <RouterLink class="nav-link" to="/cart">
          Kosár
          <span class="badge bg-danger ms-1">{{ store.cartCount }}</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";
const store = useProductStore();
</script>
