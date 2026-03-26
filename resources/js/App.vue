<script setup>
import { useRoute } from 'vue-router'
import Breadcrumb from '../components/Breadcrumb.vue'
import { watch } from 'vue'
const route = useRoute()
watch(
    () => route.fullPath,
    () => {
        document.title = route.meta.title || 'Admin'
    },
    { immediate: true }
)
</script>
<template>
    <Header />
    <div class="p-4">
        <Breadcrumb />
    </div>

    <router-view></router-view>
</template>
