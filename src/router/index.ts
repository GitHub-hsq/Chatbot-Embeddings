import { createRouter, createWebHistory } from 'vue-router/auto'

const router = createRouter({
    history: createWebHistory(),
    // the routes property is handled by the plugin
})


router.beforeEach((to, from, next) => {
    // to and from are both route objects. must call `next`.
    if(1!==1) {

    }else {
        next()// 放行
    }
})

export default router