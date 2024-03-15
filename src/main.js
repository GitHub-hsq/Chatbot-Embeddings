import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import store from './store';
import { createRouter, createWebHistory } from 'vue-router/auto'

const router = createRouter({
    history: createWebHistory(),
    // the routes property is handled by the plugin
})

createApp(App).use(router).use(store).mount('#app')
