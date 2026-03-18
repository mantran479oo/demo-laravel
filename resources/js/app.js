// // resources/js/app.js
// import { createApp } from 'vue'
// import { createPinia } from 'pinia'
// import router from '../router'
// import App from '../../Modules/Auth/resources/js/pages/ProductList.vue'
//
// // 🔥 Auto register global components
// const app = createApp({App})
//
// // import tất cả component từ modules
//
// // Pinia store
// const pinia = createPinia()
// app.use(pinia)
//
// // Vue Router
// app.use(router)
//
// app.mount('#app')
//
// // 🔹 Kiểm tra router đã load chưa
// if (router) {
//     console.log('Router đã được khởi tạo ✅')
//     const loadedRoutes = router.getRoutes()
//     console.log(`Tổng số route hiện có: ${loadedRoutes.length}`)
//     loadedRoutes.forEach(r => console.log(`- ${r.path}`))
// } else {
//     console.log('Router chưa được khởi tạo ❌')
// }
import { createApp } from 'vue'
import App from './App.vue'
import router from '../router'

const app = createApp(App)
const componentModules = import.meta.glob('../../Modules/**/resources/js/components/*.vue', { eager: true })
Object.entries(componentModules).forEach(([path, module]) => {
    const componentName = module.default.name || path.split('/').pop().replace('.vue', '')
    app.component(componentName, module.default)
})

app.use(router)  // 🔹 bắt buộc phải dùng router
app.mount('#app')
