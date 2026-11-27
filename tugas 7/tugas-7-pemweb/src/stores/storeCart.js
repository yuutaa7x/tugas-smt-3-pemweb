import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  // State: menyimpan daftar item di keranjang
  const items = ref([])

  // Action: menambah produk ke keranjang
  const addItem = (product) => {
    const existingItem = items.value.find(item => item.id === product.id)

    if (existingItem) {
      // Jika buku sudah ada di keranjang, tambah jumlahnya (quantity)
      existingItem.quantity++
    } else {
      // Jika belum ada, masukkan item baru dengan quantity awal 1
      items.value.push({
        id: product.id,
        name: product.name,
        price: product.price,
        quantity: 1
      })
    }
  }

  // Action: menghapus item dari keranjang berdasarkan id
  const removeItem = (id) => {
    items.value = items.value.filter(item => item.id !== id)
  }

  // Getter: menghitung total jumlah barang di keranjang
  const totalItems = computed(() => {
    return items.value.reduce((total, item) => total + item.quantity, 0)
  })

  // Getter: menghitung total harga keseluruhan
  const totalPrice = computed(() => {
    return items.value.reduce((total, item) => total + (item.price * item.quantity), 0)
  })

  return {
    items,
    addItem,
    removeItem,
    totalItems,
    totalPrice
  }
})

