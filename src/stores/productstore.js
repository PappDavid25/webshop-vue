import { defineStore } from "pinia";
import productsData from "../assets/products.json";

export const useProductStore = defineStore("productStore", {
  state: () => ({
    products: productsData,
    cart: [],
  }),

  getters: {
    cartCount: (state) =>
      state.cart.reduce((sum, item) => sum + item.quantity, 0),

    cartTotal: (state) =>
      state.cart.reduce((sum, item) => {
        const product = state.products.find((p) => p.id === item.productId);
        return sum + (product?.price ?? 0) * item.quantity;
      }, 0),
  },

  actions: {
    addToCart(productId) {
      const product = this.products.find((p) => p.id === productId);
      if (!product || product.stock <= 0) return;

      const cartItem = this.cart.find((i) => i.productId === productId);
      if (cartItem) cartItem.quantity++;
      else this.cart.push({ productId, quantity: 1 });

      product.stock--;
    },

    increaseQuantity(productId) {
      const product = this.products.find((p) => p.id === productId);
      if (!product || product.stock <= 0) return;

      const cartItem = this.cart.find((i) => i.productId === productId);
      if (!cartItem) return;

      cartItem.quantity++;
      product.stock--;
    },

    decreaseQuantity(productId) {
      const cartItem = this.cart.find((i) => i.productId === productId);
      const product = this.products.find((p) => p.id === productId);
      if (!cartItem || !product) return;

      cartItem.quantity--;
      product.stock++;

      if (cartItem.quantity === 0) {
        this.cart = this.cart.filter((i) => i.productId !== productId);
      }
    },

    removeFromCart(productId) {
      const cartItem = this.cart.find((i) => i.productId === productId);
      const product = this.products.find((p) => p.id === productId);
      if (!cartItem || !product) return;

      product.stock += cartItem.quantity;
      this.cart = this.cart.filter((i) => i.productId !== productId);
    },
  },
});
