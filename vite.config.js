import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vue from '@vitejs/plugin-vue';
import AutoImport from 'unplugin-auto-import/vite';
import Components from 'unplugin-vue-components/vite'

export default defineConfig({
    server: {
        https: true
    },
    plugins: [
        AutoImport({
            imports: ['vue', 'vue-router', 'pinia'],
            dirs: [
                './Modules/**/resources/js/stores'
            ],
            dts: true
        }),
        Components({
            dirs: [
                './Modules/**/resources/js/components'
            ],
            deep: true
        }),
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        vue({
            template: {
                transformAssetUrls: {
                    base: null,
                    includeAbsolute: false,
                },
            },
        }),
    ],
});
