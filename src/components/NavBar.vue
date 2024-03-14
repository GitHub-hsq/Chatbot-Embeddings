<template>
    <div style="background-image: url('../assets/images/preview.jpg'); width: 100vw;">
        <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
            <div class="container">
                <router-link class="navbar-brand" to="/">King of Bots</router-link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/pk', 'nav-link': router_name !== '/pk'}" aria-current="page" to="/pk">对战</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/record', 'nav-link': router_name !== '/record'}" to="/record">对局列表</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router_name === '/ranklist', 'nav-link': router_name !== '/ranklist'}" to="/ranklist">排行榜</router-link>
                        </li>
                    </ul>
                    <ul class="navbar-nav">
                        <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            Dropdown link
                        </a>
                        <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li>
                                <router-link class="dropdown-item" to="/user/bot">我的bot</router-link>
                            </li>
                            <li><a class="dropdown-item" href="#">个人信息</a></li>
                            <li><a class="dropdown-item" href="#">退出登录</a></li>
                        </ul>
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

const router = useRoute();
let router_name = computed(() => router.name)
</script>

<style scoped>

</style>