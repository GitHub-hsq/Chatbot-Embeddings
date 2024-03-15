<template>
    <div class="center-container">
        <a-card :title="titleType" :bordered="false" style="width: 350px">
            <a-form
            :model="formState"
            name="basic"
            :label-col="{ span: 8 }"
            :wrapper-col="{ span: 16 }"
            autocomplete="off"
            @finish="onFinish"
            @finishFailed="onFinishFailed"
            >
                <a-form-item
                    label="账户"
                    name="username"
                    :rules="[{ required: true, message: '请输入用户名!' }]"
                >
                    <a-input v-model:value="formState.username" allow-clear />
                </a-form-item>
            
                <a-form-item
                    label="密码"
                    name="password"
                    :rules="[{ required: true, message: '请输入密码!' }]"
                >
                    <a-input-password v-model:value="formState.password" allow-clear />
                </a-form-item>

                <a-form-item
                    v-if="isRegister"
                    label="确认密码"
                    name="confirmedPassword"
                    :rules="[{ required: true, message: '请输入密码!' }]"
                >
                    <a-input-password v-model:value="formState.confirmedPassword" allow-clear />
                </a-form-item>
            
                <a-form-item v-if="!isRegister" name="remember" :wrapper-col="{ offset: 8, span: 16 }">
                    <a-checkbox v-model:checked="formState.remember">记住我</a-checkbox>
                </a-form-item>
            
                <a-form-item :wrapper-col="{ offset: 4, span: 16 }">
                    <a-button type="primary" html-type="submit" style="width: 110%;">登录</a-button>
                </a-form-item>
            </a-form>
            <a-card-meta>
                <template #description>
                    <div v-if="!isRegister" class="card-meta-center">
                        <span>还没有账户？</span>
                        <el-link>前往注册</el-link>
                    </div>
                    <div v-else class="card-meta-center">
                        <span>已有账户，</span>
                        <el-link>前往登录</el-link>
                    </div>
    
                </template>
            </a-card-meta>
        </a-card>
    </div>
</template>
<script lang="ts" setup>
import { reactive } from 'vue';

defineProps({
  titleType: {
    type: String,
    default: '用户登录',
  },
  isRegister: {
    type: Boolean,
    default: false,
  },
})

interface FormState {
    username: string;
    password: string;
    remember: boolean;
}

const formState = reactive<FormState>({
    username: '',
    password: '',
    remember: true,
});

const onFinish = (values: any) => {
    console.log('Success:', formState);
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
      
      