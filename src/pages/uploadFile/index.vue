<template>
    <div class="center" style="margin-top: 1%; max-height: calc(100vh - 7.7vh);">
        <a-card class="upload_center">
            <div class="display_column">
                <a-upload-dragger
                v-model:fileList="fileList"
                accept=".doc,.docx,.xml,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                name="file"
                :multiple="true"
                action="https://www.mocky.io/v2/5cc8019d300000980a055e76"
                @change="handleChange"
                @drop="handleDrop"
                style="width: 80%;"
                class="display_column"
                >
                    <p class="ant-upload-drag-icon">
                        <inbox-outlined></inbox-outlined>
                    </p>
                    <p class="ant-upload-text">点击或者拖拽上传</p>
                    <p class="ant-upload-hint">
                    支持批量上传，可上传TXT文件或者word文档
                    </p>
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
                <a-button @click="sendMessage"  type="primary" size="large" :loading="submitLoading" style="margin-top: 20px; width: 25%;">生成Embedding</a-button>
            </div>
        </a-card>
    </div>

</template>
<script lang="ts" setup>
import { ref } from 'vue';
import { InboxOutlined } from '@ant-design/icons-vue';
import { message, Upload } from 'ant-design-vue';
import type { UploadChangeParam, UploadProps } from 'ant-design-vue';
import { sendTextEmbedding } from "../../store/api";
import { useStore } from 'vuex';

const store = useStore();
const fileList = ref([]);
const sendText = ref<String>('');

const beforeUpload: UploadProps['beforeUpload'] = file => {
  const isPNG = file.type === 'image/png';
  if (!isPNG) {
    message.error(`${file.name} 不是可上传文件类型`);
  }
  return isPNG || Upload.LIST_IGNORE;
};

const handleChange = (info: UploadChangeParam) => {
    const status = info.file.status;
    if (status !== 'uploading') {
        console.log(info.file, info.fileList);
    }
    if (status === 'done') {
        message.success(`${info.file.name} file uploaded successfully.`);
    } else if (status === 'error') {
        message.error(`${info.file.name} file upload failed.`);
    }
};

function handleDrop(e: DragEvent) {
    console.log(e);
}

const submitLoading = ref<Boolean>(false)

// 手动上传数据
const sendMessage = () => {
    submitLoading.value = true
    sendTextEmbedding({input:sendText.value, model: "text-embedding-3-small"},  {
        headers: {
            'Authorization': 'Bearer ' + store.state.user.token
        }
    }).then((res)=>{
        message.success("文本上传成功")
        sendText.value = ''// 清空内容
        submitLoading.value = false
        console.log("success：",res)
    }).catch((error)=>{
        message.error(`文本上传失败！${error.data.message}`)
        submitLoading.value = false
        console.log("error：",error)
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
}

</style>
  
  