<template>
    <LogIn v-if="isShow" />
</template>
<script lang="ts" setup>
import LogIn from '../../../components/LogIn.vue';
import { reactive, ref } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router'

interface FormState {
    username: string;
    password: string;
    remember: boolean;
}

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

const formState = reactive<FormState>({
    username: '',
    password: '',
    remember: true,
});

const onFinish = (values: any) => {
    console.log('Success:', values);
};

const onFinishFailed = (errorInfo: any) => {
    console.log('Failed:', errorInfo);
};
</script>

<style lang="less" scoped>
.center-container {
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: transparent; 
    padding: 30px;
    .card-meta-center {
        display: flex;
        align-content: center;
        .el-link {
            margin-right: 8px;
        }
        .el-link .el-icon--right.el-icon {
            vertical-align: text-bottom;
        }
    }

}
</style>
  
  