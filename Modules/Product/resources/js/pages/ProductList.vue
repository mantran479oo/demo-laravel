<template>
    <div>
        <h1>Danh sách sản phẩm (Parent)</h1>
        <ComponentList/>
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
