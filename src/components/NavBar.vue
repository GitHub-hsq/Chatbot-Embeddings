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
                        <router-link :class="{ 'nav-link active': router.path === '/document', 'nav-link': router.path !== '/document'}" to="/document">文档</router-link>
                        </li>
                    </ul>
                    <ul class="navbar-nav" v-if="store.state.user.is_login">
                        <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle"  @mouseover="handleMouseOver" id="navbarDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                            {{store.state.user.username}}
                        </a>
                        <!-- <ul class="dropdown-menu" aria-labelledby="navbarDropdown">
                            <li><router-link to="/user/account/info" class="dropdown-item">个人信息</router-link></li>
                            <li><a class="dropdown-item" style="user-select: none;" @click="logout">退出登录</a></li>
                        </ul> -->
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
    <el-affix v-if="isShowUserInfo" @mouseleave="handleMouseLeave" id="userinfo-body" class="userinfo-affix">
    <!-- <el-affix v-if="isShowUserInfo" id="userinfo-body" class="userinfo-affix"> -->
        <a-card hoverable style="width: 17vw;">
            <template #cover>
                <img
                alt="example"
                src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
                />
            </template>
            <!-- 下面这是操作列表 -->
            <template #actions>
                <setting-outlined key="setting" />
                <edit-outlined key="edit" @click="gotoUserInfo"/>
                <div style="width: 100%;" @mouseover="hoverin" @mouseleave="hoverout" @click="logout">
                    <img v-if="isShowHoverLogout" style="width: 14px;" src="@/assets/static/logoutin.svg">
                    <img v-else style="width: 14px;" src="@/assets/static/logout.svg">
                </div>
            </template>
            <a-card-meta :title="store.state.user.username" :description="store.state.user.signature? store.state.user.signature : '他/她太懒了，什么也没有写 .'">
            </a-card-meta>
        </a-card>
    </el-affix>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { SettingOutlined, EditOutlined } from '@ant-design/icons-vue';

const router = useRouter();
const store = useStore();

const isShowUserInfo = ref<boolean>(false)
const isShowHoverLogout = ref<boolean>(false)

const gotoUserInfo = () => {
    handleMouseLeave()
    router.push("/user/account/info")
}

const logout = () => {
    handleMouseLeave()
    store.dispatch("user/logout")
}

const handleMouseOver = () => {
    isShowUserInfo.value = true;
}
const handleMouseLeave = () => {
    isShowUserInfo.value = false;
    hoverout();
}
const hoverin = () => {
    isShowHoverLogout.value = true;
}
const hoverout = () => {
    isShowHoverLogout.value = false;
}
</script>

<style scoped>

.userinfo-affix {
    z-index: 999;
    position: fixed;
    right: 23px;
    top: 2.5vh;
    padding-top: 3.5vh;
    :deep(.ant-card-body) {
        padding: 24px 10px;
        border-radius: 0%;
    }
}
</style>