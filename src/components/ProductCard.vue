<script setup>
// imports
import { ref } from "vue";
import AppCountInput from "./AppCountInput.vue";

// props
const props = defineProps({
  hardware: Object,
});

// emits
defineEmits(["addToCart"])

// data
const count = ref(0);
</script>
<template>
  <li class="card">
    <img :src="`/images/${hardware.image}`" class="mb-3" width="300" />
    <div>
      {{ hardware.name }} - <span class="text-green-500">${{hardware.price}}</span>
      <div class="text-center m-4">
        <AppCountInput v-model="count" />
      </div>
      <span class="bg-gray-200 text-gray-800 px-2 py-1 rounded"> {{ hardware.type }} </span> <br><br>
      <AppButton
        class="primary" @click="$emit('addToCart', count), (count = 0)">Afegir al muntatge</AppButton>
    </div>
  </li>
</template>
