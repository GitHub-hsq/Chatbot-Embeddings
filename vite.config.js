import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import VueRouter from 'unplugin-vue-router/vite'


// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    VueRouter(),
    vue()
  ],
  resolve: {// 手动配置别名
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  },
})
