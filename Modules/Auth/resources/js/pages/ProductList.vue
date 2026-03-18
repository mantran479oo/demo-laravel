<template>
    <div>
        <h1>Danh sách sản phẩm (Parent)</h1>
        <router-view></router-view>
    </div>
</template>

<script>
export default {
    name: 'ProductList',
    mounted() {
        console.log('ProductList parent mounted ✅')
    }
}
</script>
