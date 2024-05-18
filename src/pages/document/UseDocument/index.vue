<template>
        <div class="boss">
                <div class="main">
                        <div class="login-title">
                                <div class="login-title-icon" @click="gohome">
                                        <img style="width: 45px; margin-right: 2px;" src="@/assets/static/ChatGPT.svg" alt="商标">
                                        <span style="color: #555; font-size: 18px;">哈士奇 AI</span>
                                </div>
                                
                                <div class="login-title-gohome">
                                        <el-link style="color: #555; font-size: 15px;" @click="gohome">返回首页</el-link>
                                </div>
                        </div>
                        <div class="body">
                                <h4>第一步：注册-登录</h4>
                                <ul>
                                        <li>点击主页快速开始进行注册并登录</li>
                                </ul>
                                <img style="width: 80%; margin-bottom: 1%; margin-right: 2px;" src="@/assets/images/loginView.png" alt="登录界面">
                                <h4>第二步：文本上传</h4>
                                <ul>
                                        <li>登录成功后进入文档上传界面上传文档</li>
                                </ul>
                                <img style="width: 80%; margin-bottom: 1%; margin-right: 2px;" src="@/assets/images/uploadFiles.png" alt="数据上传界面">
                                <h4>第三步：使用工具</h4>
                                <ul>
                                        <li>数据上传成功后返回对话界面，打开数据库链接就可根据上传文档的内容进行问答</li>
                                </ul>  
                                <img style="width: 80%; margin-bottom: 1%; margin-right: 2px;" src="@/assets/images/chatView.png" alt="聊天界面">
                        </div>

                </div>    
        </div>

</template>

<script lang='ts' setup>
import {useRouter} from 'vue-router'

const router = useRouter();
const gohome = () => {
    router.push('/')
}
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
    flex-direction: column;
    align-items: start;
    padding: 0 5%;
}

.body {
    display: flex;
    flex-direction: column;
    align-items: start;
    padding: 0 5%;  
    color: #555;
    height: 88vh;
    overflow-y: auto;
}
/* 隐藏滚动条 */
::-webkit-scrollbar {
  display: none;
}

.login-title {
    user-select: none;
    display: flex;
    width: 100%;
    padding: 2vh 0;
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
</style>