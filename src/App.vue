<script setup>
import TheHeader from "@/components/TheHeader.vue";
import ProductCard from "@/components/ProductCard.vue";
import {useHardwareStore} from "@/stores/useProductStore.js";
import { onMounted } from "vue";
import { storeToRefs } from "pinia";
import { useCartShop } from "./stores/cartShop";

const hardwareStore = useHardwareStore();
const { hardwareRef } = storeToRefs(hardwareStore);

const cart = useCartShop();

hardwareStore.fill();


function addNewProduct(){
  hardwareStore.addProduct({
    id: 1,
    name: "Nou hardware",
  })
}

</script>

<template>
  <div class="container">
    <TheHeader />

    <h1 class="text-2xl font-bold mb-4 text-blue-900">Components Disponibles</h1> <br>

    <ul class="sm:flex flex-wrap lg:flex-nowrap gap-5">
      <ProductCard
        v-for="hardware in hardwareStore.hardwareRef"
        :key="hardware.name"
        :hardware="hardware"
        @addToCart="cart.addProductes(hardware, $event)" 
      />
    </ul>
  </div>
</template>
