<template>
  <div v-if="store.cart.length === 0" class="alert alert-warning">
    A kosár üres.
    <RouterLink to="/" class="btn btn-link">Vissza a termékekhez</RouterLink>
  </div>

  <table v-else class="table">
    <thead>
      <tr>
        <th>Termék</th>
        <th>Egységár</th>
        <th>Mennyiség</th>
        <th>Részösszeg</th>
        <th>Művelet</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="item in store.cart" :key="item.productId">
        <td>{{ product(item).name }}</td>
        <td>{{ product(item).price }} Ft</td>
        <td>
          <button
            class="btn btn-sm btn-secondary"
            @click="store.decreaseQuantity(item.productId)"
          >
            -
          </button>
          {{ item.quantity }}
          <button
            class="btn btn-sm btn-secondary"
            @click="store.increaseQuantity(item.productId)"
          >
            +
          </button>
        </td>
        <td>{{ product(item).price * item.quantity }} Ft</td>
        <td>
          <button
            class="btn btn-danger btn-sm"
            @click="store.removeFromCart(item.productId)"
          >
            Törlés
          </button>
        </td>
      </tr>
    </tbody>
  </table>

  <h4 class="text-end">Összesen: {{ store.cartTotal }} Ft</h4>
</template>

<script setup>
import { useProductStore } from "../stores/productStore";
const store = useProductStore();

function product(item) {
  return store.products.find((p) => p.id === item.productId);
}
</script>
