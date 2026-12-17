import { defineStore } from "pinia";
import { computed, ref } from "vue";

export const useCartShop = defineStore("cartShop", () =>{
    const cart = ref([]);

    function addProductes(producte, comptador){
        const totalProductes = parseInt(comptador) 
        for(let i=0; i<totalProductes; i++){
            cart.value.push({...producte})
        }

    }


    const contar = computed(()=>cart.value.length);

    return{cart, addProductes, contar               }


})


