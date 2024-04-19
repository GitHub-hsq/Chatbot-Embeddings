import { createRouter, createWebHistory } from 'vue-router/auto'
import store from '@/store'


const router = createRouter({
    history: createWebHistory(),
})


router.beforeEach((to, from, next) => {
    if(to.name !== '/' && to.name !== '/user/account/register' && to.name !== '/user/account/login' && to.name !== '/document/UseDocument/') {
        // 需要鉴权
        if(localStorage.getItem("jwt_token")) {
            next()
        } else {
            store.dispatch("user/logout")
            next('/user/account/login') // 重定向到登录页面
        }
    } else {
        next()// 放行
    }
})

export default router