import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import VueRouter from 'unplugin-vue-router/vite'
import Components from 'unplugin-vue-components/vite'
import {
  AntDesignVueResolver,
  ElementPlusResolver 
} from 'unplugin-vue-components/resolvers'

import viteBaseConfig from './vite.base.config'
import viteDevConfig from './vite.dev.config'
import viteProdConfig from './vite.prod.config'

// 策略模式
const envResolver = {
  "build": () => {
    console.log("生产环境执行。。。")
    return Object.assign({}, viteBaseConfig, viteProdConfig)
  },
  "serve": () => {
    console.log("开发环境执行。。。")
    return Object.assign({}, viteBaseConfig, viteDevConfig)
  }
}

export default defineConfig(({ command }) => {
  console.log("执行的是:", command)
  return envResolver[command]();
})
