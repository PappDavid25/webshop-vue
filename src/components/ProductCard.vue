<template>
  <div class="card">
    <h3>{{ product.name }}</h3>
    <p>{{ product.price }} Ft</p>
    <p>Készlet: {{ product.stock }}</p>

    <button @click="onAddToCart" :disabled="product.stock <= 0">Kosárba</button>
  </div>
</template>

<script setup>
import { useToast } from "vue-toastification";
import { useProductStore } from "../stores/productStore";

const props = defineProps({
  product: { type: Object, required: true },
});

const toast = useToast();
const store = useProductStore();
function onAddToCart() {
  const ok = store.addToCart(props.product.id);
  if (ok) toast.success("Sikeresen hozzáadva a kosárhoz!");
  else toast.error("Nincs készleten!");
}
</script>

<style scoped>
.card {
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
}
</style>
