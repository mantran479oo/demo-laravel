console.log('Product routes loaded');
import ProductList from './pages/ProductList.vue'
import ProductDetail from './pages/ProductDetail.vue'

export default [
    {
        path: '/admin/product',
        name: 'product',
        children: [
            {
                path: 'list',
                name: 'product.list',
                component: ProductList
            },
            {
                path: 'detail',
                name: 'product.detail',
                component: ProductDetail
            }
        ]
    }
]
