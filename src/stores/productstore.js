import { defineStore } from "pinia";
import { ref, computed } from "vue";
import productsData from "../assets/products.json";

export const useProductStore = defineStore("productStore", () => {
  const products = ref(productsData);
  const cart = ref([]);

  const cartCount = computed(() =>
    cart.value.reduce((sum, item) => sum + item.quantity, 0)
  );

  const cartTotal = computed(() =>
    cart.value.reduce((sum, item) => {
      const product = products.value.find((p) => p.id === item.productId);
      return sum + (product?.price ?? 0) * item.quantity;
    }, 0)
  );

  function addToCart(productId) {
    const product = products.value.find((p) => p.id === productId);
    if (!product || product.stock <= 0) return false;

    const cartItem = cart.value.find((i) => i.productId === productId);
    if (cartItem) cartItem.quantity++;
    else cart.value.push({ productId, quantity: 1 });

    product.stock--;
    return true;
  }

  function increaseQuantity(productId) {
    const product = products.value.find((p) => p.id === productId);
    if (!product || product.stock <= 0) return false;

    const cartItem = cart.value.find((i) => i.productId === productId);
    if (!cartItem) return false;

    cartItem.quantity++;
    product.stock--;
    return true;
  }

  function decreaseQuantity(productId) {
    const cartItem = cart.value.find((i) => i.productId === productId);
    const product = products.value.find((p) => p.id === productId);
    if (!cartItem || !product) return false;

    cartItem.quantity--;
    product.stock++;

    if (cartItem.quantity === 0) {
      cart.value = cart.value.filter((i) => i.productId !== productId);
    }

    return true;
  }

  function removeFromCart(productId) {
    const cartItem = cart.value.find((i) => i.productId === productId);
    const product = products.value.find((p) => p.id === productId);
    if (!cartItem || !product) return false;

    product.stock += cartItem.quantity;
    cart.value = cart.value.filter((i) => i.productId !== productId);

    return true;
  }

  return {
    products,
    cart,
    cartCount,
    cartTotal,
    addToCart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  };
});
