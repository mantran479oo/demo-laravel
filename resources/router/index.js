import { createRouter, createWebHistory } from 'vue-router'

// Tự động import tất cả routes.js từ Modules
const routeModules = import.meta.glob('../../Modules/**/resources/js/routes.js', { eager: true })

let routes = []

Object.values(routeModules).forEach(module => {
    routes = routes.concat(module.default)
})

const router = createRouter({
    history: createWebHistory(),
    routes
})

console.log('Tổng số route đã load:', routes.length)
console.log('Tổng số route đã loadasd:', routes)
routes.forEach(r => console.log(r.path)) // in ra tất cả đường dẫn

export default router
