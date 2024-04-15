<template>
    <div class="center" style="margin-top: 1%; max-height: calc(100vh - 7.7vh);">
        <a-card class="upload_center">
            <div class="display_column">
                <a-upload-dragger
                v-model:fileList="fileList"
                accept=".md,.txt,.pdf,.doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                name="file"
                :multiple="true"
                :progress="progress"
                :action="apiURL + '/uploadfile'"
                :headers="headers"
                :beforeUpload="beforeUpload"
                @change="handleChange"
                @drop="handleDrop"
                style="width: 80%;"
                class="display_column"
                >
                    <p class="ant-upload-drag-icon">
                        <inbox-outlined></inbox-outlined>
                    </p>
                    <p class="ant-upload-text">点击或者拖拽上传</p>
                    <p class="ant-upload-hint" style="margin-bottom: 5px;">支持批量上传，可上传TXT、Word、PDF、Markdown等文档</p>
                    <p class="ant-upload-hint" >暂不支持图片上传，请删除文档里的图片内容</p>
                    
                    <template v-slot:iconRender="{ file }">
                        <img v-if="file.type === 'text/plain'" src="@/assets/static/txtIcon.svg" style="width: 24px;" />
                        <img v-else-if="file.type === 'application/msword'" src="@/assets/static/wordIcon.svg" style="width: 24px;" />
                        <img v-else-if="file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'" src="@/assets/static/wordIcon.svg" style="width: 24px;" />
                        <img v-else-if="file.type === 'application/pdf'" src="@/assets/static/WPSIcon.svg" style="width: 24px;" />
                        <img v-else-if="getFileType(file) === 'application/md'" src="@/assets/static/markdownIcon.svg" style="width: 24px;" />
                    </template>
                </a-upload-dragger> 
            </div>

            <div class="upload_center" style="margin: 50px 0;">
                <a-textarea
                style="width: 65%;"
                v-model:value="sendText"
                allowClear 
                showCount
                placeholder="请输入"
                :auto-size="{ minRows: 4, maxRows: 9 }"
                />
                <el-button color="#626aef" @click="sendMessage"  type="primary" size="large" :loading="submitLoading" style=" font-size: 16px; margin-top: 20px; width: 25%;">生成Embedding</el-button>
            </div>
        </a-card>
    </div>

</template>
<script lang="ts" setup>
import { ref,reactive } from 'vue';
import { InboxOutlined } from '@ant-design/icons-vue';
import { message, Upload } from 'ant-design-vue';
import type { UploadChangeParam, UploadProps } from 'ant-design-vue';
import { sendTextEmbedding } from "../../store/api";
import { useStore } from 'vuex';

const apiURL = import.meta.env.VITE_REACT_APP_API_URL;

const store = useStore();
const fileList = ref([]);
const sendText = ref<String>('');

// 自定义进度条
const progress: UploadProps['progress'] = {
  strokeColor: {
    '0%': '#108ee9',
    '100%': '#87d068',
  },
  strokeWidth: 3,
  format: percent => `${parseFloat(percent.toFixed(2))}%`,
  class: 'test',
};

// 检查文件扩展名，并返回自定义的文件类型标识
function getFileType(file) {
  const fileName = file.name;
  const extension = fileName.slice(((fileName.lastIndexOf(".") - 1) >>> 0) + 2);
  switch (extension.toLowerCase()) {
    case 'md':
      return 'application/md';
    case 'txt':
      return 'text/plain';
    case 'pdf':
      return 'application/pdf';
    case 'doc':
    case 'docx':
      return 'application/msword';
    default:
      return file.type; // 如果无法识别，返回原始type属性
  }
}

let headers = reactive({Authorization:''});

const beforeUpload = () => {
    const { token } = store.state.user;
    
    if (!token) {
        message.error("上传失败，权限不足");
        return null; // 返回 null 表示没有 token
    }

    headers.Authorization = 'Bearer ' + store.state.user.token
    return true;
};

// 上传文件改变时的状态
const handleChange = (info: UploadChangeParam) => {
    const status = info.file.status;
    console.log("上传返回的信息是:", info.file)
    if (status === "done") {// 上传结束
        let outmessage = info.file.response.message;
        if(info.file.response.status === 'success') {
            message.success(`${info.file.name} 文件上传成功.`);
        } else {
            message.error(`${info.file.name} 文件上传失败. \n 失败原因:${outmessage}`);
        }
    }
};

// 当文件被拖入上传区域时执行的回调功能
function handleDrop(e: DragEvent) {
    console.log("拖拽进入的内容:", e);
}

const submitLoading = ref<Boolean>(false)

// 手动上传数据
const sendMessage = () => {
    if(!sendText.value.length) {
        message.info("请输入需要生成Embedding的内容")
        return;
    }
    submitLoading.value = true
    sendTextEmbedding({input:sendText.value, model: "text-embedding-3-small"},  {
        headers: {
            'Authorization': 'Bearer ' + store.state.user.token
        }
    }).then((res)=>{
        message.success("文本上传成功")
        sendText.value = ''// 清空内容
        submitLoading.value = false
    }).catch((error)=>{
        message.error(`文本上传失败！${error.data.message}`)
        submitLoading.value = false
    })
}

</script>

<style lang="less" scoped>
.center {
    display: flex;
    justify-content: center;
}
.display_column {
    display: flex;
    flex-direction: column;
    align-items: center;
}
.upload_center {
    .display_column;
    background-color: #f9f9f9;
    width: 80vw;
    :deep(.ant-upload-list) {
        width: 60%;
        .ant-upload-list-item-name {
            display: flex;
            align-items: center;
        }
    }
    :deep(.ant-upload-text-icon) {
        display: flex;
        align-items: center;
    }
}

</style>
  
  