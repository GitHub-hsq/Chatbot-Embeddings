<template>
    <div class="main">
        <el-table 
          :data="filterTableData" 
          v-loading="loading"
          element-loading-text="正在拼命加载中..."
          :default-sort="{ prop: 'documentType', order: 'descending' }"
          boder     
          ref="multipleTableRef" 
          @selection-change="handleSelectionChange" 
          style="display: flex; justify-content: center; width: 100%; height: calc(100vh - 7.7vh);"
          >

          <el-table-column fixed type="selection" style="flex: 1;" />
          <el-table-column style="flex: 1;" label="文档类型" prop="documentType" />

          <el-table-column style="flex: 210;" label="文档内容" prop="text" />

          <el-table-column fixed="right" style="display: flex; justify-content: center; " align="right">
            <template #header>
              <div style="display: flex; justify-content: center; align-items: center;">
                <el-button
                type="danger"
                style="margin: 0 20px;"
                @click="handleDeleteList"
                >多选删除</el-button>
                <el-input v-model="search" :suffix-icon="Search" placeholder="请输入文档内容搜索" />
              </div>
            </template>
            <template #default="scope">

              <el-button
              v-if="(store.state.user.persona === '管理员' || store.state.user.persona === '超级管理员') && scope.row.documentType === '全员公开'"
              size="small"
              color="#626aef"
              style="margin: 20px 0px;"
              @click="editDocumentType(scope.row, '管理层公开')"
              >设为仅管理层公开</el-button>

              <el-button
              v-else-if="store.state.user.persona === '管理员' || store.state.user.persona === '超级管理员'"
              size="small"
              type="success"
              style="margin: 20px 0px;"
              @click="editDocumentType(scope.row, '全员公开')"
              >设为全员公开</el-button>

              <el-button
              size="small"
              type="danger"
              style="margin: 0 20px;"
              @click="handleDelete(scope.$index, scope.row)"
              >删除</el-button>
            </template>
          </el-table-column>
        </el-table>
    </div>

</template>

<script lang='ts' setup>
import { computed, ref } from 'vue'
import { ElTable } from 'element-plus'
import {getDocuments, deleteDocuments, editDocument} from './api'
import {useStore} from 'vuex'
import { cloneDeep, result } from 'lodash';
import { message } from 'ant-design-vue';
import { Search } from '@element-plus/icons-vue'


interface Document {
  id: string
  text: string,
  documentType: string
}
let tableData = ref<Document[]>([])
const getHeaders = () => {
  return {Authorization: "Bearer " + store.state.user.token}
}
const store = useStore()
const loading = ref<boolean>(false)
const multipleTableRef = ref<InstanceType<typeof ElTable>>()
const multipleSelection = ref<Document[]>([])
const handleSelectionChange = (val: Document) => {
  multipleSelection.value = val
}

const search = ref('')
const filterTableData = computed(() =>
  tableData.value.filter(
    (data) =>
      !search.value ||
      data.text.toLowerCase().includes(search.value.toLowerCase())
  )
)

const handleDelete = (index: number, row: Document) => {
  loading.value = true
  let params = [];
  params.push(row.id);
  deleteDocuments({ids:cloneDeep(params)}, {headers: {Authorization: "Bearer " + store.state.user.token}}).then((result) => {
    getTableData()
    message.success("删除成功")
    loading.value = false
  }).catch((error)=> {
    message.error("删除失败", error.message)
    loading.value = false
  })
}

const handleDeleteList = () => {
  loading.value = true
  const ids = multipleSelection.value.map(item => item.id)
  if(ids.length <= 0) {
    message.warning("请选择文档后删除")
    loading.value = false
    return
  }
  deleteDocuments({ids:cloneDeep(ids)}, {headers: getHeaders()}).then((result) => {
    getTableData()
    loading.value = false
    message.success("删除成功")
  }).catch((error)=> {
    loading.value = false
    message.error("删除失败", error.message)
  })
}

const editDocumentType  = (row, operation) => {
  loading.value = true
  editDocument({id: row.id, operation: operation},{headers: getHeaders()}).then((result) => {
    message.success(result.data.message)
    getTableData()

  }).catch((error) => {
    message.error("系统错误")
  })
}

const getTableData = () => {
  loading.value = true
  getDocuments({
    headers: getHeaders()
  }).then((result) => {
    tableData.value = cloneDeep(result.data)
    loading.value = false
  }).catch((error)=> {
    if(error.response.status === 404) {
      message.info("当前没有上传的文档")
    } else {
      message.error("获取文档失败")
    }
    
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

:deep(.el-table__body) {
  display: flex;
  colgroup {
    display: none;
  }
}

:deep(.el-table__header) {
  height: 6.5vh;
}
</style>