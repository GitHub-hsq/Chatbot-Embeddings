import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import store from './store';
import router from './router';
import 'element-plus/dist/index.css'

createApp(App).use(router).use(store).mount('#app')
