<template>
    <div class="info-body" v-if="store.state.user.is_login">
        <div class="info-article">
            <img src="https://picx.zhimg.com/v2-5c1e3043809e42d07844ed024e3af6e8_1440w.jpg?source=32738c0c" alt="背景加载失败">
            <div class="info-article-footer" v-if="!isEditClick">
                <div class="footer-left">
                    <span style="font-size: 22px; color: rgb(233 65 65);">{{ store.state.user.username }}</span>
                    <span style="color: #bfbfbf;">{{ store.state.user.signature ? store.state.user.signature : '他/她太懒了，什么也没有写 .' }}</span>
                </div>
                <div v-if="!isEditmouse" @mouseover="handleMouseOver" class="footer-right">
                    <span ><img style="width: 40px;" src="@/assets/static/edit.svg" alt="编辑加载失败"></span>
                </div>
                <div v-else @click="handleClickEdit" @mouseleave="handleMouseLeave" class="footer-right-in">
                    <span ><img style="width: 40px;" src="@/assets/static/editin.svg" alt="编辑加载失败"></span>
                </div>
            </div>

            <div class="info-form-body" :class="{'extension-body': extension}" v-if="isEditClick">
                <el-form
                    ref="ruleFormRef"
                    style="width: 60%;"
                    :model="ruleForm"
                    status-icon
                    :rules="rules"
                    label-width="auto"
                    class="demo-ruleForm"
                    v-loading="isSubmitLoading"
                    element-loading-text="正在拼命加载中..."
                >

                    <el-form-item label="用户名" prop="username">
                        <el-input v-model="ruleForm.username" type="username" autocomplete="username" />
                    </el-form-item>

                    <el-form-item label="新密码" prop="password">
                        <el-input v-model="ruleForm.password" type="password" show-password autocomplete="new-password" />
                    </el-form-item>

                    <el-form-item v-if="ruleForm.password" label="确认密码" prop="confirmedPassword">
                        <el-input v-model="ruleForm.confirmedPassword" type="confirmedPassword" show-password autocomplete="off" />
                    </el-form-item>

                    <el-form-item label="签名" prop="signature">
                        <el-input v-model="ruleForm.signature" type="textarea" />
                    </el-form-item>

                    <el-form-item>
                        <el-button :loading="isSubmitLoading" style="width: 20%;" size="large" @click="submitForm(ruleFormRef)">提交</el-button>
                        <el-button style="width: 20%;" size="large" @click="cancel(ruleFormRef)">取消</el-button>
                    </el-form-item>

                </el-form>
            </div>
        </div>
    </div>

</template>

<script lang="ts" setup>
import { ref, reactive, nextTick } from 'vue';
import { useStore } from 'vuex';
import type { FormInstance, FormRules } from 'element-plus'
import { message } from 'ant-design-vue';

const store = useStore();

let isEditmouse = ref<boolean>(false)
let isEditClick = ref<boolean>(false)
let isSubmitLoading = ref<boolean>(false)
let extension = ref<boolean>(false)

const ruleFormRef = ref<FormInstance>()

const validateUserName = (rule: any, value: any, callback: any) => {
    if(value.lenght > 50) {
        callback(new Error('用户名太长，请重新输入'))
    } else {
        // 调用接口查询用户名是否重复了
        callback()
    }
}

const validatePass = (rule: any, value: any, callback: any) => {
    if (ruleForm.confirmedPassword !== '' && value) {
      if (!ruleFormRef.value) return
      ruleFormRef.value.validateField('confirmedPassword', () => null)
    }
    callback()
}
const validatePass2 = (rule: any, value: any, callback: any) => {
  if (value === '') {
    callback(new Error('请输入确认密码'))
  } else if (value !== ruleForm.password) {
    callback(new Error("两次输入的密码不一致"))
  } else {
    callback()
  }
}

const ruleForm = reactive({
  username: '',
  password: '',
  confirmedPassword: '',
  signature: ''
})

const rules = reactive<FormRules<typeof ruleForm>>({
  username: [{ validator: validateUserName, trigger: 'blur'}],
  password: [{ validator: validatePass, trigger: 'blur' }],
  confirmedPassword: [{ validator: validatePass2, trigger: 'blur' }]
})

const submitForm = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  isSubmitLoading.value = true
  formEl.validate((valid) => {
    if (valid) {
        store.dispatch('user/editUserInfo',{
            data: Object.assign({},ruleForm),
            success(rse) {
                formEl.resetFields()
                isSubmitLoading.value = false
                extension.value = false;
                isEditSubmit()
                message.success(rse.message)
                store.dispatch('user/getinfo', {
                    success(rse) {
                    },
                    error(error) {
                        message.error("获取更新后的用户信息失败",error.data.message)    
                    }
                })
            },
            error(error) {
                message.success('修改失败', error.message)
            }
        })
    } else {
        isSubmitLoading.value = false
      console.log('数据校验失败!')
      return false
    }
  })
}

const cancel = (formEl: FormInstance | undefined) => {
  if (!formEl) return
  formEl.resetFields()
  extension.value = false;
  isEditSubmit()
}

const handleMouseOver = () => {
    isEditmouse.value = true;
}
const handleMouseLeave = () => {
    isEditmouse.value = false;
}

const handleClickEdit = () => {
    ruleForm.username = store.state.user.username;
    ruleForm.signature = store.state.user.signature;
    isEditClick.value = true;
    handleMouseLeave();
    nextTick(() => {
        extension.value = true;
    });
}
const isEditSubmit = () => {
    isEditClick.value = false;
}

</script>

<style lang="less"scoped>
.info-body {
    max-height: calc(100vh - 7.7vh);
    width: 100vw;
    padding: 13px 10%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    .info-article {
        min-height: 37vh;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: end;
        .info-article-footer {
            display: flex;
            padding: 10px 5%;
            background-color: #fff;
            .footer-left {
                display: flex;
                flex-direction: column;
                align-items: start;
                flex: 15;
            }
            .footer-right {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .footer-right-in {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
        }
        /* 基础样式 */
        .info-form-body {
            display: flex;
            width: 100%;
            height: 1px; /* 初始高度 */
            padding: 20px 15%;
            background-color: #fff;
            transition: height 1s ease; /* 这里定义了过渡效果 */
        }
        /* 扩展时的样式 */
        .extension-body {
            height: 300px; /* 新的高度，确保这是想要的高度值 */
        }
    }
}
</style>