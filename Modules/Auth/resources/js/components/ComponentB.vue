<template>
    <div id="late-div"></div>
    <Teleport defer to="#late-div">asdasdasd</Teleport>

</template>

<style scoped>
.modal {
    position: fixed;
    z-index: 999;
    top: 20%;
    left: 50%;
    width: 300px;
    margin-left: -150px;
}
</style>
<script setup>
import { ref } from 'vue'
const open = ref(false)
</script>
