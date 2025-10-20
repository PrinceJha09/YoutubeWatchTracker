import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteStaticCopy } from 'vite-plugin-static-copy'
import { resolve } from 'path'

export default defineConfig({
  plugins: [react(), tailwindcss(), viteStaticCopy({
      targets: [
        {
          src: 'manifest.json',
          dest: '.'     // copies to /build/
        },
        {
          src: 'src/contentScript.js',
          dest: 'src'   // copies to /build/src/
        },
        {
          src: 'src/background.js',
          dest: 'src'
        },
        {
          src: 'src/assets/*',
          dest: 'assets'
        }
      ]
    })],
  base: './',
  root: '.', 
  build: {
    outDir: 'build',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        popup: resolve(__dirname, 'index.html'),
      },
      output: {
        entryFileNames: `assets/[name]-[hash].js`,
        chunkFileNames: `assets/[name]-[hash].js`,
        assetFileNames: `assets/[name]-[hash].[ext]`,
      },
    },
  },
})

