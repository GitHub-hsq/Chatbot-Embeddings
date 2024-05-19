<template>
<div class="boss">
    <div class="main">
        <div :class="{'login-loading': loginclickextension, 'aside': !loginclickextension}">
            <div class="loading">
                <div v-for="index in 36" :key="index" class="dot"></div>
            </div>
        </div>
        <div :class="{'aside-right': !loginclick && !registerclick,'login': loginclick, 'register': registerclick}">
            <div class="login-title">
                <div class="login-title-icon" @click="gohome">
                    <img style="width: 35px; margin-right: 2px;" src="@/assets/static/ChatGPT.svg" alt="商标">
                    <span style="color: #555;">MAX 科技</span>
                </div>
                
                <div class="login-title-gohome">
                    <el-link @click="gohome">返回首页</el-link>
                </div>
            </div>
            <div class="center-container">
                <a-card :title="titleType" :bordered="false" style="width: 350px;text-align: center;">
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
                            <a-input v-model:value="formState.username" placeholder="请输入用户名" allow-clear />
                        </a-form-item>
                    
                        <a-form-item
                            v-if="!isRegister"
                            label="密码"
                            name="password"
                        >
                            <a-input-password placeholder="请输入密码" v-model:value="formState.password" allow-clear />
                        </a-form-item>

                        <a-form-item
                            v-else
                            label="密码"
                            name="password"
                        >
                            <a-input-password placeholder="请输入密码" autocomplete="new-password" v-model:value="formState.password" allow-clear />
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
                                <el-button @click="onFinish" v-if="!isRegister" :loading="submitLoading" type="primary" html-type="submit" color="#626aef" style="width: 100%;">登录</el-button>   
                                <el-button @click="onFinish" v-else type="primary" :loading="submitLoading" html-type="submit" color="#626aef" style="width: 90%;">注册</el-button>   
                        </div>
                    </a-form>
                    <a-card-meta>
                        <template #description>
                            <div v-if="!isRegister" class="card-meta-center" style="justify-content: space-between;">
                                <div class="contenter-center" style="justify-content: start;">
                                    <span>还没有账户？</span>
                                    <el-link @click="gotoRegister">前往注册</el-link>
                                </div>

                                <el-link @click="ResetPassword" style="margin-right: 0;">忘记密码</el-link>
                            </div>
                            <div v-else class="card-meta-center">
                                <span>已有账户，</span>
                                <el-link @click="gotoLogin">前往登录</el-link>
                            </div>
            
                        </template>
                    </a-card-meta>
                </a-card>
            </div>
        </div>
    </div>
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

const loginclick = ref<boolean>(false)
const registerclick = ref<boolean>(false)
const loginclickextension = ref<boolean>(false)

const gohome = () => {
    router.push('/')
}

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
  confirmedPassword: [{ required: true, validator: validatePass2, trigger: 'change' }],
};

// 重置表单
const resetForm = () => {
    formRef.value?.resetFields();
}


const onFinish = (values: any) => {
    submitLoading.value = true;
    if(!props.isRegister) { 
        loginclick.value = true;
        nextTick(() => {
            loginclickextension.value = true
        })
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
                loginclick.value = false;
                loginclickextension.value = false
                message.error(`登录失败：${res.data.reason}`)
                submitLoading.value = false
            }
        })
    }else {
        registerclick.value = true;
        nextTick(() => {
            loginclickextension.value = true
        })
        userStore.dispatch("user/register", {
            data: formState,
            success(res) {
                message.success("注册成功")
                router.push("/user/account/login")
            },
            error(res) {
                registerclick.value = false;
                loginclickextension.value = false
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

const ResetPassword = () => {
    message.info("请联系管理员重置密码")
}

defineExpose({
    resetForm
})
</script>

<style lang="less" scoped>
.boss {
    z-index: 999;
    position: fixed;
    height: 100vh;
    width: 100vw;
    top: 0;
    background-color: #f9f9f9;
}

.main {
    display: flex;
    width: 100vw;
    height: 100%;
    .aside {
        flex: 8;
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        background-color: #000;
        width: 75%;
    }
    .login-loading {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100%;
        background-color: #000;
        width: 100vw;
        transition: width 0.2s ease;
        
        :deep(.dot)::before{
            animation: rotate-black 1s infinite;

        }
        :deep(.dot)::after {
            animation: rotate-white 1s infinite;
        }
    }
}

.login {
    display: none;
}
.register {
    display: none;
}
.aside-right {
    flex: 9;
    display: flex;
    flex-direction: column;
    padding: 13px 80px;
}
.login-title {
    user-select: none;
    display: flex;
    flex: 1;
    justify-content: space-between;
    align-items: center;
    .login-title-icon {
        display: flex;
        justify-content: start;
        align-items: center;
        cursor: pointer;
    }
    .login-title-gohome {
        cursor: pointer;
    }
}

.contenter-center {
    display: flex;
    justify-content: center;
    align-items: center;
}

.center-container {
    display: flex;
    flex: 17;
    flex-direction: column;
    .contenter-center;
    background-color: transparent; 
    padding: 30px 0px;
    margin-bottom: 40px;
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
        user-select: none;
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
:deep(.ant-card-head) {
    user-select: none;
    font-size: 22px;
    height: 60px;
}
:deep(.ant-card-body) {
    height: 320px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}
:deep(.ant-checkbox-checked .ant-checkbox-inner) {
    background-color: #626aef;
    border-color: #626aef;
}

@ballSize: 1vw; /*小球的尺寸 */
@containerSize: 20vw; /*容器的尺寸*/
@n: 36;/** 数量 */
@pDeg: 360deg/@n;
@duration: 2.5s; /**持续的时间 */

.loading {
width: @containerSize;
height: @containerSize;
margin: 50px 50px;
position: relative;
border-radius:50%;
.dot {
    position: absolute;
    left: 50%;
    top: 0;
    width: @ballSize;
    height: @ballSize;
    margin-left: calc(-@ballSize / 2);
    margin-top: calc(-@ballSize / 2);
    transform-origin: center (@containerSize/2 + @ballSize/2);
    perspective: 70px;
    transform-style: preserve-3d;
    .loop (@i) when (@i > 0) {
    &:nth-child(@{i}) {
        transform: rotate(calc(@pDeg * (@i - 1)));
        &::before,
        &::after {
        animation-delay: calc(-@duration / @n * (@i - 1) * 6);
        }
    }
    .loop(@i - 1);
    }
    .loop(@n);

    &::before,&::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    width: @ballSize;
    height: @ballSize;
    border-radius: 50%;
    }

    &::before {
    top: -100%;
    background: #7355ed;
    // box-shadow: 0 0 calc(@ballSize/2) 0.5px #f5fff5;

    animation: rotate-black @duration infinite;
    @keyframes rotate-black {
        0% {
        animation-timing-function: ease-in;
        }
        25% {
        transform: translate3d(0, 100%, @ballSize); //向上移动一个身位
        animation-timing-function: ease-out;
        }
        50% {
        transform: translate3d(0, 200%, 0); // 向下移动两个身位
        animation-timing-function: ease-in;
        }
        75% {
        transform: translate3d(0, 100%, -@ballSize); // 回到原点
        animation-timing-function: ease-out;
        }
    }
    }
    &::after {
    top: 100%;
    background: #FFF;
    // box-shadow: 0 0 calc(@ballSize/2) 0.5px #ebeaea;

    animation: rotate-white @duration infinite;
    @keyframes rotate-white {
        0% {
        animation-timing-function: ease-in;
        }
        25% {
        transform: translate3d(0, -100%, -@ballSize); // 向下移动一个身位
        animation-timing-function: ease-out;
        }
        50% {
        transform: translate3d(0, -200%, 0);
        animation-timing-function: ease-in;
        }
        75% {
        transform: translate3d(0, -100%, @ballSize);
        animation-timing-function: ease-out;
        }
    }
    }
}
}
</style>
      
      