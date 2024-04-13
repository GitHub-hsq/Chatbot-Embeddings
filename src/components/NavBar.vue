<template>
    <div style="background-color: rgba(23, 23, 23); width: 100vw; height: 7.7vh;">
        <nav class="navbar navbar-expand-lg navbar-dark">
            <div class="container">
                <router-link class="navbar-brand" to="/">哈士奇 AI</router-link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/chat', 'nav-link': router.path !== '/chat'}" aria-current="page" to="/chat">劳动小哈</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/uploadFile', 'nav-link': router.path !== '/uploadFile'}" to="/uploadFile">数据上传</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/dataManagement', 'nav-link': router.path !== '/dataManagement'}" to="/dataManagement">待开发</router-link>
                        </li>
                    </ul>
                    <ul class="navbar-nav" v-if="userStore.state.user.is_login">
                        <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            {{userStore.state.user.username}}
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <!-- <li>
                                <router-link class="dropdown-item" to="/user/bot">我的bot</router-link>
                            </li> -->
                            <li><a class="dropdown-item" href="#">个人信息</a></li>
                            <li><a class="dropdown-item" style="user-select: none;" @click="logout">退出登录</a></li>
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

const logout = () => {
    userStore.dispatch("user/logout")
}
</script>

<style scoped>

</style>