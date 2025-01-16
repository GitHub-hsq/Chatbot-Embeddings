import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import VueRouter from 'unplugin-vue-router/vite'
import Components from 'unplugin-vue-components/vite'
import {
  AntDesignVueResolver 
} from 'unplugin-vue-components/resolvers'
import { ElementPlusResolver } from 'unplugin-vue-components/resolvers'
import AutoImport from 'unplugin-auto-import/vite';
// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    AutoImport({
      resolvers: [ElementPlusResolver()]
    }),
    Components({ 
      resolvers: [
        AntDesignVueResolver({
          importStyle: false, //禁止将组件的 CSS 样式作为 JavaScript 对象导入
        }),
        ElementPlusResolver()
      ],
    }),
    VueRouter(),//自动配置路由
    vue()
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@assets': path.resolve(__dirname, './src/assets'),
    }
  },
  css: {
    preprocessorOptions: {
      less: {
        javascriptEnabled: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        // 设置图片输出文件名格式
        assetFileNames: "[hash].[name].[ext]"
      },
    },
    assetsInlineLimit: 4096, // 小于4kb压缩成base64
    assetsDir: "static", // 输出的静态资源文件名设置
  },
})
