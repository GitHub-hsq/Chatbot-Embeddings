<template>
    <LogIn v-if="isShow" />
</template>
<script lang="ts" setup>
import LogIn from '../../../components/LogIn.vue';
import { reactive, ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router'

const store = useStore();
const router = useRouter();

const isShow = ref(false);

(()=> {
    const jwt_token = localStorage.getItem("jwt_token");
    if(jwt_token) {
        store.commit("user/updateToken", jwt_token)
        store.dispatch("user/getinfo", {
            success(rse) {
                router.push("/")
            },
            error(error) {
                isShow.value = true
            }
        })
    }else {// 用户没有登录
        isShow.value = true
    }
})()
</script>

<style lang="less" scoped>

</style>
  
  