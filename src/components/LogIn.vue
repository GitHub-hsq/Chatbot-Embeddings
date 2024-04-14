<template>
    <div class="center-container">
        <a-card :title="titleType" :bordered="false" style="width: 350px">
            <a-form
            ref="formRef"
            :model="formState"
            :rules="rules"
            name="basic"
            :wrapper-col="{ span: 16 }"
            autocomplete="off"
            @finish="onFinish"
            @finishFailed="onFinishFailed"
            class="form-center"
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
                >
                    <a-input-password placeholder="请输入密码" v-model:value="formState.password" allow-clear />
                </a-form-item>

                <a-form-item
                    v-if="isRegister"
                    label="确认密码"
                    name="confirmedPassword"
                >
                    <a-input-password style="width: 92%;" placeholder="请输入确认密码" v-model:value="formState.confirmedPassword" allow-clear />
                </a-form-item>
            
                <a-form-item v-if="!isRegister" name="remember">
                    <a-checkbox v-model:checked="formState.remember">记住我</a-checkbox>
                </a-form-item>
            
                <div class="submit-button">
                        <a-button v-if="!isRegister" :loading="submitLoading" type="primary" html-type="submit" style="width: 100%;">登录</a-button>   
                        <a-button v-else type="primary" :loading="submitLoading" html-type="submit" style="width: 90%;">注册</a-button>   
                </div>
            </a-form>
            <a-card-meta>
                <template #description>
                    <div v-if="!isRegister" class="card-meta-center" style="justify-content: space-between;">
                        <div class="contenter-center">
                            <span>还没有账户？</span>
                            <el-link @click="gotoRegister">前往注册</el-link>
                        </div>

                        <el-link style="margin-right: 0;">忘记密码</el-link>
                    </div>
                    <div v-else class="card-meta-center">
                        <span>已有账户，</span>
                        <el-link @click="gotoLogin">前往登录</el-link>
                    </div>
    
                </template>
            </a-card-meta>
        </a-card>
    </div>
</template>
<script lang="ts" setup>
import { nextTick, reactive, ref } from 'vue';
import type { Rule } from 'ant-design-vue/es/form';
import { message, type FormInstance } from 'ant-design-vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const props = defineProps({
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
    confirmedPassword?: string;
    remember: boolean;
}

const userStore = useStore();
const router = useRouter();
const formRef = ref<FormInstance>();

const formState = reactive<FormState>({
    username: '',
    password: '',
    remember: true,
});



const submitLoading = ref<Boolean>(false)

const validatePass = async (_rule: Rule, value: string) => {
  if (value === '') {
    return Promise.reject('请输入密码');
  } else {
    if (formState.confirmedPassword && formState.confirmedPassword !== '' && props.isRegister) {
        formRef.value?.validateFields('confirmedPassword');
    }
    return Promise.resolve();
  }
};

const validatePass2 = async (_rule: Rule, value: string) => {
  if (value === '') {
    return Promise.reject('请输入确认密码');
  } else if (value !== formState.password) {
    return Promise.reject("输入的两次密码不一致");
  } else {
    return Promise.resolve();
  }
};

const rules: Record<string, Rule[]> = {
  password: [{ required: true, validator: validatePass, trigger: 'change' }],
  confirmedPassword: [{ validator: validatePass2, trigger: 'change' }],
};

// 重置表单
const resetForm = () => {
    formRef.value?.resetFields();
}


const onFinish = (values: any) => {
    submitLoading.value = true;
    if(!props.isRegister) { 
        userStore.dispatch("user/login", {
            data: formState,
            success(res) {
                userStore.dispatch("user/getinfo", {
                    success(rse) {
                        message.success("登录成功")
                        router.push("/chat")
                    },
                    error(error) {
                        message.error("获取用户信息失败",error.message)
                    }
                })
                
            },
            error(res) {
                message.error(`登录失败：${res.data.reason}`)
                submitLoading.value = false
            }
        })
    }else {
        userStore.dispatch("user/register", {
            data: formState,
            success(res) {
                message.success("注册成功")
                router.push("/user/account/login")
            },
            error(res) {
                message.error("注册失败," + res.message)
                submitLoading.value = false
            }
        })
    }
};

const onFinishFailed = (errorInfo: any) => {
    console.log('提交的数据校验失败:', errorInfo);
};

const gotoRegister = () => {

    router.push('/user/account/register')
    
}
const gotoLogin = () => {
    router.push('/user/account/login')
}

defineExpose({
    resetForm
})
</script>

<style lang="less" scoped>
.contenter-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.center-container {
    .contenter-center;
    background-color: transparent; 
    padding: 30px;
    .form-center {
        display: flex;
        flex-direction: column;
        .submit-button {
            width: 100%;
            display: flex;
            justify-content: center;
            margin-bottom: 20px;
        }
    }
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

:deep(.ant-form-item-control-input-content) {
    display: flex;
    width: 100%;
}
:deep(.ant-form-row) {
    width: 100%;
}
</style>
      
      