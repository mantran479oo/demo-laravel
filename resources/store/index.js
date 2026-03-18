// resources/js/store/index.js
import { defineStore } from 'pinia'

const storesModules = import.meta.glob('../../Modules/**/resources/js/store.js', { eager: true })
const stores = {}

Object.entries(storesModules).forEach(([path, module]) => {
    const storeName = module.default?.$id || path.split('/').slice(-3, -2)[0] // tên module
    if(module.default) stores[storeName] = module.default
})

export default stores
