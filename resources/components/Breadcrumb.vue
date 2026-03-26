<script setup>
import { useRoute } from 'vue-router'
import { computed, ref, watchEffect } from 'vue'

const route = useRoute()
const items = ref([])

watchEffect(async () => {
    const matched = route.matched

    let result = []

    for (const r of matched) {
        if (!r.meta?.breadcrumb) continue

        if (typeof r.meta.breadcrumb === 'function') {
            const data = await r.meta.breadcrumb(route)
            result.push(...data)
        } else {
            result.push(...r.meta.breadcrumb)
        }
    }

    items.value = result
})
</script>
<template>
    <nav class="flex items-center gap-2 text-sm">
        <template v-for="(item, index) in items" :key="index">
            <router-link
                v-if="item.to"
                :to="item.to"
                class="text-blue-600 hover:underline">
                {{ item.label }}
            </router-link>
            <span v-else class="text-gray-500">{{ item.label }}</span>
            <span v-if="index < items.length - 1" class="text-gray-400">/</span>
        </template>
    </nav>
</template>
