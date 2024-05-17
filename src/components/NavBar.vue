<template>
    <div style="background-color: rgba(23, 23, 23); width: 100vw; height: 7.7vh;">
        <nav class="navbar navbar-expand-lg navbar-dark">
            <div class="container">
                <div class="login-title-icon navbar-brand" @click="gohome">
                    <img style="width: 35px; margin-right: 4px;" src="@/assets/static/openai.svg" alt="商标">
                    <span style="color: #e6e6e6; font-size: 18px;">MAX 科技</span>
                </div>
                <!-- <router-link class="navbar-brand" to="/">哈士奇 AI</router-link> -->
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNavDropdown" aria-controls="navbarNavDropdown" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="navbarNavDropdown">
                    <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/chat', 'nav-link': router.path !== '/chat'}" aria-current="page" to="/chat">对话</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/uploadFile', 'nav-link': router.path !== '/uploadFile'}" to="/uploadFile">文档上传</router-link>
                        </li>
                        <li class="nav-item">
                        <router-link :class="{ 'nav-link active': router.path === '/document', 'nav-link': router.path !== '/document'}" to="/document">文档管理</router-link>
                        </li>
                        <li class="nav-item" v-if="store.state.user.persona !== '普通用户' && store.state.user.persona">
                        <router-link :class="{ 'nav-link active': router.path === '/roleManage', 'nav-link': router.path !== '/roleManage'}" to="/roleManage">用户管理</router-link>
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
                <setting-outlined key="setting" @click="gotoSetting"/>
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

    <el-dialog v-model="dialogTableVisible"  title="设置" width="40vw" style="height: 70vh;">
        <div class="dialogBody" v-loading="submitting">
            <div class="dialogItem">
                <span class="database-status">清除聊天记录</span>
                <div style="width: 40%;">
                    <el-select v-model="ClearRange" placeholder="Select" style="width: 60%; margin-right: 10px; color: #333;">
                        <el-option
                            v-for="item in options"
                            :key="item.value"
                            :label="item.label"
                            :value="item.value"
                        />
                    </el-select>
                    <el-button color="#626aef" class="subminButton" html-type="submit" :loading="submitting" type="primary" @click="handleClearance">
                    清除
                    </el-button>
                </div>

            </div>
        </div>
    </el-dialog>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { SettingOutlined, EditOutlined } from '@ant-design/icons-vue';
import { deleteChatHistory } from '../pages/document/api'
import { ElMessage } from 'element-plus'

const router = useRouter();
const store = useStore();

const isShowUserInfo = ref<boolean>(false)
const isShowHoverLogout = ref<boolean>(false)
const dialogTableVisible = ref(false)
const submitting = ref(false)

const getHeaders = () => {
  return {Authorization: "Bearer " + store.state.user.token}
}

const options = [
  {
    value: '所有',
    label: '所有',
  },
  {
    value: '一周前',
    label: '一周前',
  },
  {
    value: '三天前',
    label: '三天前',
  }
]

const ClearRange = ref<string>('一周前')

const gohome = () => {
    router.push('/')
}

const gotoUserInfo = () => {
    handleMouseLeave()
    router.push("/user/account/info")
}

const gotoSetting = () => {
    handleMouseLeave()
    dialogTableVisible.value = true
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

const deleteChat = (weekAgo) => {
    deleteChatHistory({id:null, datetime: weekAgo}, {headers: getHeaders()}).then((result) => {
        submitting.value = false
        if(result.data.status === 'success') {
            ElMessage.success(result.data.message)
        } else {
            ElMessage.error(result.data.message)
        }  
    }).catch((error)=> {
        submitting.value = false
        ElMessage.error("操作失败", error.message)
    })
}

const handleClearance = () => {
    submitting.value = true
    let now = new Date(); // 获取当前日期和时间
    if(ClearRange.value === '所有') {
        deleteChat(now)
    } else if(ClearRange.value === '一周前') {
        let oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000); // 一周有7天，一天有24小时，一小时有60分钟，一分钟有60秒，一秒有1000毫秒
        deleteChat(oneWeekAgo)

    } else if(ClearRange.value === '三天前') {
        let threeDaysAgo = new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000);
        deleteChat(threeDaysAgo)

    }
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

.login-title-icon {
        display: flex;
        justify-content: start;
        align-items: center;
        cursor: pointer;
    }

.dialogBody {
    display: flex;
    flex-direction: column;
    margin-top: 3%;
    .dialogItem {
        display: flex;
        align-items: center;
        justify-content: space-between;
    }
}
.database-status {
    font-family: Arial, sans-serif; /* 设置字体 */
    font-size: 17px; /* 设置字体大小 */
    font-weight: bold; /* 设置字体粗细 */
    color: #333; /* 设置字体颜色 */
}
</style>