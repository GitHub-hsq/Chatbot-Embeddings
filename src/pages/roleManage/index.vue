<template>
  <div class="main">
    <el-table 
    :data="filterTableData" 
    v-loading="loading"
    empty-text="未找到相关用户"
    :default-sort="{ prop: 'persona', order: 'descending' }"
    style="width: 100%; height:calc(100vh - 7.7vh);"
    >
      <el-table-column label="用户ID" prop="userid" />
      <el-table-column label="用户名" prop="username" />
      <!-- <el-table-column label="用户身份" prop="persona" /> -->

      <el-table-column label="用户身份">
        <template #default="persona">
          <div style="display: flex;" v-if="persona.row.persona === '超级管理员'">
            <img style="width: 30%;" src="@/assets/static/svip.svg">
          </div>
          <div style="display: flex;" v-else-if="persona.row.persona === '管理员'">
            <img style="width: 25%;" src="@/assets/static/vip.svg">
          </div>
          <div style="display: flex;" v-else>
            <img style="width: 22%; " src="@/assets/static/putong.svg">
          </div>
          
        </template>
      </el-table-column>
      <el-table-column align="right">
        <template #header>
          <el-input v-model="search" size="small" placeholder="输入 用户名 或者 ID 进行搜索" />
        </template>
        <template #default="scope" v-if="store.state.user.persona === '超级管理员'">
          <el-button v-if="scope.row.persona !== '超级管理员' && scope.row.persona === '普通用户'" size="small" @click="handleEdit('Upgrade', scope.row)">
            升级为管理员
          </el-button>
          <el-button v-else-if="scope.row.persona !== '超级管理员' && scope.row.persona === '管理员'" size="small" @click="handleEdit('Demotion', scope.row)">
            撤职为普通用户
          </el-button>

          <el-button size="small" @click="ResetUserPassword(scope.row)">
            重置密码
          </el-button>

          <el-button
            v-if="scope.row.persona !== '超级管理员'"
            size="small"
            type="danger"
            @click="handleDelete(scope.$index, scope.row)"
          >
            删除
          </el-button>
        </template>
        <template #default="scope" v-else-if="store.state.user.persona === '管理员'">
          <el-button size="small" @click="ResetUserPassword(scope.row)">
            重置密码
          </el-button>
          <el-button
            size="small"
            type="danger"
            @click="handleDelete(scope.$index, scope.row)"
          >
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>

<script lang="ts" setup>
import { computed, ref } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { getUserPersonaList, OrdinaryUserUpgrade, OrdinaryUserDemotion, DeleteUser, ResetUser } from '../document/api'
import { cloneDeep } from 'lodash'
import { message } from 'ant-design-vue';

interface UserPersona {
  userid: number
  username: string
  persona: string
}

let tableData = ref<UserPersona[]>([])

const getHeaders = () => {
  return {Authorization: "Bearer " + store.state.user.token}
}
const store = useStore()
let loading = ref<boolean>(false)

const search = ref('')
const filterTableData = computed(() =>
  tableData.value.filter(
    (data) =>
      !search.value ||
      data.username.toLowerCase().includes(search.value.toLowerCase()) ||
      data.userid.toString() === search.value
  )
)
const handleEdit = (operationType: string, row: UserPersona) => {
  if(operationType === 'Upgrade') {
    loading.value = true
    OrdinaryUserUpgrade({id:row.userid},{
    headers: getHeaders()
    }).then((res) => {
      message.success(res.data.message)
      getTableData()
    }).catch((error)=> {
      loading.value = false
      message.error("系统错误")
    })
  } else if(operationType === 'Demotion') {
    loading.value = true
    OrdinaryUserDemotion({id:row.userid},{
    headers: getHeaders()
    }).then((res) => {
      message.success(res.data.message)
      getTableData()
    }).catch((error)=> {
      loading.value = false
      message.error("系统错误")
    })
  }
}
const handleDelete = (index: number, row: UserPersona) => {
  loading.value = true
  DeleteUser({id:row.userid},{
  headers: getHeaders()
  }).then((res) => {
    message.success(res.data.message)
    getTableData()
  }).catch((error)=> {
    loading.value = false
    message.error("系统错误")
  })
}

const ResetUserPassword = (row: UserPersona) => {
  loading.value = true
  ResetUser({id:row.userid},{
  headers: getHeaders()
  }).then((res) => {
    message.success(res.data.message)
    getTableData()
  }).catch((error)=> {
    loading.value = false
    message.error("系统错误")
  })
}

const getTableData = () => {
  loading.value = true
  getUserPersonaList({
    headers: getHeaders()
  }).then((result) => {
    tableData.value = cloneDeep(result.data)
    loading.value = false
  }).catch((error)=> {
    message.error("获取文档失败", error)
    
    loading.value = false
  })
}
getTableData()
</script>
<style lang="less" scoped>
.main {
  display: flex;
  justify-content: center;
  padding: 0 6vw;
  width: 100vw;
  max-height: calc(100vh - 7.7vh);
}
:deep(.el-table__header) {
  height: 6.5vh;
}
</style>