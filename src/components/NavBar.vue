<template>
    <div style="background-image: url('../assets/images/preview.jpg'); width: 100vw; height: 7.7vh;">
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container">
                <router-link class="navbar-brand" to="/">King of Bots</router-link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/chat', 'nav-link': router_name !== '/chat'}" aria-current="page" to="/chat">劳动小哈</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/uploadFile', 'nav-link': router_name !== '/uploadFile'}" to="/uploadFile">数据上传</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/dataManagement', 'nav-link': router_name !== '/dataManagement'}" to="/dataManagement">排行榜</router-link>
                        </li>
                    </ul>
                    {{ userStore.state.user.is_login }}
                    <ul class="navbar-nav" v-if="userStore.state.user.is_login">
                        <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            {{userStore.state.user.username}}
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li>
                                <router-link class="dropdown-item" to="/user/bot">我的bot</router-link>
                            </li>
                            <li><a class="dropdown-item" href="#">个人信息</a></li>
                            <li><a class="dropdown-item" @click="logout">退出登录</a></li>
                        </ul>
                        </li>
                    </ul>
                    <ul class="navbar-nav" v-else>
                        <li class="nav-item dropdown">
                            <router-link class="nav-link" to="/user/account/login" role="button">
                                登录
                            </router-link>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>

    </div>
    
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useStore } from 'vuex';

const router = useRoute();
const userStore = useStore();

let router_name = computed(() => router.name)

const logout = () => {
    userStore.dispatch("user/logout")
}
</script>

<style scoped>

</style>