import process from 'node:process'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig(({ mode }) => ({
    plugins: [
        react(),
        tailwindcss()
    ],
    resolve: {
        alias: {
        // Baris ini memberi tahu Vite bahwa @ = folder src
        "@": fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
    base: loadEnv(mode, process.cwd(), '').VITE_BASE_PATH || '/',
}))
