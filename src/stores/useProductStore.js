import { defineStore } from "pinia";
import { ref } from "vue";
import hardware from "@/data/hardware.json";

export const useHardwareStore = defineStore('HardwareStore', () => {
    let hardwareRef = ref([])

    function fill(){
        hardwareRef.value = hardware
    }
    return{hardwareRef, fill}
});

