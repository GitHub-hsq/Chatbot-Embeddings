<template>
    <LogIn ref="resetDatas" :isRegister="true" :titleType="'用户注册'" />
</template>
<script lang="ts" setup>
import LogIn from '../../../components/LogIn.vue';
import { nextTick, reactive, ref } from 'vue';

interface FormState {
    username: string;
    password: string;
    remember: boolean;
}

const resetDatas = ref()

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

nextTick(() => {
    resetDatas.value?.resetForm()// 重置表单
})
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
  
  