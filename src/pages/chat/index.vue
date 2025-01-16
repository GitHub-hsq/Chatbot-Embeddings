<template>
    <div class="onecenter" v-loading="loading">

      <a-space class="connectStatus">
        <div class="selectModel">
          <a-select
            ref="selectModelRef"
            :bordered="false"
            v-model:value="chatModel"
            style="min-width: 170px;"
          >
          <a-select-option v-for="option in selectModelOptions" :key="option.value" :value="option.value" :style="{ fontSize: '16px' }">{{ option.label }}</a-select-option>
          </a-select>
        </div>

        <div>        
          <span class="database-status">数据库连接状态：</span>
          <a-switch v-model:checked="connectDatabase" :loading="connectLoading" @change="switchConnectDatabase" />
        </div>
      </a-space>

      <a-list
        bordered
        :split="false"
        :data-source="comments"
        :header="`共 ${comments.length} 条对话`"
        item-layout="horizontal"
        class="list "
      >
        <template #renderItem="{ item }">
          <a-list-item class="list-item">
            <!-- AI回答 -->
            <commentItem
              v-if="item.author === 'OpenAI'"
              :openAIauthorName="item.author"
              :openAIauthorTime="item.datetime"
              :openAIcontent="item.content"
            ></commentItem>

            <!-- 用户提问 -->
            <commentItem
              v-else
              messageType="Role"
              :authorName="item.author"
              :authorTime="item.datetime"
              :avatar="item.avatar"
              :content="item.content"
            ></commentItem>
            
          </a-list-item>
        </template>
      </a-list>
  
      <a-comment class="inputComment">
        <template #content>
          <div class="inputContent">
            <a-textarea v-model:value="value" placeholder="请输入" @keydown="handleKeyDown" :auto-size="{ minRows: 3, maxRows: 5 }" class="inputBody" />
            <el-button color="#626aef" class="subminButton" html-type="submit" :loading="submitting" type="primary" @click="handleSubmit">
              提交
            </el-button>
          </div>
        </template>
      </a-comment>
  
    </div>
</template>

<script setup lang="ts">
import { nextTick,onMounted, onUnmounted, ref, computed } from 'vue'
import { EventStreamContentType, fetchEventSource } from "@microsoft/fetch-event-source";
import type { ChatOptions, IChoices } from '../typings/types';
import type { SelectProps } from 'ant-design-vue';
import { prettyObject, getHeaders } from "../utils/format";
import { message } from 'ant-design-vue';
import { useStore, Store } from 'vuex';
import commentItem from '../../components/chat/commentItem.vue';
import { cloneDeep } from 'lodash'
import localforage from 'localforage';
import { saveChatHistory, getHistory } from '../document/api'
  
type Comment = Record<string, string>;

const store = useStore();
const selectModelOptions = ref<SelectProps['options']>([
  {
    value: 'gpt-3.5-turbo',
    label: 'gpt-3.5-turbo',
  },
  {
    value: 'gpt-3.5-turbo-0125',
    label: 'gpt-3.5-turbo-0125',
  },
  {
    value: 'gpt-4',
    label: 'gpt-4',
  },
  {
    value: 'gpt-4o',
    label: 'gpt-4o',
  },
  {
    value: 'gpt-4-all',
    label: 'gpt-4-all',
  },
  {
    value: 'claude-3-opus-0229',
    label: 'claude-3-opus-0229',
  },
  {
    value: 'gpt-4-0125-preview',
    label: 'gpt-4-0125-preview',
  },
])

let username = store.state.user.username;
let loading = ref<boolean>(false);
const chatModel = ref<string>('gpt-3.5-turbo');
const submitting = ref<boolean>(false);// 提交按钮是否可用
const value = ref<string>('');// 评论内容
const connectDatabase = ref<Boolean>(false);// 链接数据库
const connectLoading = ref<Boolean>(false);
const AiavatarUrl = ref<string>('https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp')
const comments = ref<Comment[]>([
  // {
  //   author: 'OpenAI',// 注释作者的元素
  //   avatar: AiavatarUrl.value,// 头像
  //   content: '在人工智能领域，LLM 可能指 Language Model Fine-tuning，即对语言模型进行微调。在机器学习中，Fine-tuning 是指利用预训练的模型在特定任务上进一步训练以提高性能。LLM 在自然语言处理和其他人工智能应用中被广泛使用，通过微调预训练的语言模型来适应特定的任务或数据集，以提高模型在特定任务上的表现。这种技术已经在许多领域取得了显著的成功，特别是在文本生成、对话系统和情感分析等任务中。',// 言论
  //   datetime: new Date().toLocaleString(),// 时间
  // },  
  // {
  //   author: '您',// 注释作者的元素
  //   avatar: AiavatarUrl.value,// 头像
  //   content: '作者是无敌大帅比，LLM-based Agent 指的是基于 Large Language Model（大型语言模型）的代理（Agent）。这种代理系统利用强大的预训练语言模型（如 GPT 系列、BERT 等）作为其核心，以执行特定任务或与用户进行交互。这些代理系统通常具有自然语言处理能力，能够理解和生成自然语言文本。',// 言论
  //   datetime: new Date().toLocaleString(),// 时间
  // },  
]);// 评论列表

let finished = false;
let responseText = "";
let remainText = "";

const options: ChatOptions = {
  type: 'OpenAISend',// 默认不连接数据库
  messages: [],
  config: {
    stream: true,
    model: chatModel.value,
    temperature: 0.5,
    presence_penalty: 0,
    frequency_penalty: 0,
    top_p: 1
  }
}

  const getHistorySign = (isOpenai?: boolean) => {
    localforage.getItem(`${username}_sign`).then((response) => {
      if(response === null) {
        console.log("读取聊天记录标识失败")
      } else {
        let res = response as number;
        localforage.setItem(`${username}_sign`, res += 1)
        let num = 2;
        if(res + 1 > num && isOpenai) {// 大于10条记录，将记录存储到数据库当中,并重置标识
          // 保存到数据库
          localforage.getItem(`${username}_History`).then((response) => {
            let HistoryList: Comment[] = response as Comment;
            
            saveChatHistory({
              chatList: cloneDeep(HistoryList.slice(-num))
            }, {headers: {Authorization: "Bearer " + store.state.user.token}}).then((resp)=> {
              // console.log("聊天记录存储成功",resp)
            }).catch((error) => {
              console.log("聊天记录存储失败！",error)
            })
          }).catch((error) => {
            console.log("聊天记录读取失败")
          })
          localforage.setItem(`${username}_sign`, 0)
        }
      }
    }).catch((error) => {
      console.log("读取聊天记录标识失败",error)
    })
  }

  const finish = () => {
    options.messages.push({
      role: "assistant",
      content: `${remainText}\n`
    })

    // 保存数据
    localforage.getItem(`${username}_History`).then((response) => {
      let HistoryList: Comment[] = response as Comment;
      // 判断存入的聊天记录是否大于10条，如果大于，则存储到数据库当中，否则继续使用indexDB缓存
      HistoryList.push(cloneDeep(comments.value[comments.value.length - 1]))
      localforage.setItem(`${username}_History`, HistoryList)
    }).catch((error) => {
      console.log("聊天记录读取失败")
    })
    getHistorySign(true)

    remainText = '';
    submitting.value = false;
    if (!finished) {
      finished = true;
      options.onFinish && options.onFinish(responseText + remainText);
    }
  };
  
  const handleSubmit = async () => {
    if (!value.value) {// 输入框没有内容则不提交
      return;
    }
    const Prompt = value.value;
    value.value = '';//清空输入框的内容
    submitting.value = true;
    let datatime = new Date()

    let userobject = {
      author: '您',// 注释作者的元素
      avatar: AiavatarUrl.value,// 头像
      content: Prompt,// 言论
      datetime: datatime.toLocaleString(),// 时间
    }

    localforage.getItem(`${username}_History`).then((response) => {
      let HistoryList: Comment[] = response as Comment;
      HistoryList.push(userobject)
      localforage.setItem(`${username}_History`, HistoryList)
    }).catch((error) => {
      console.log("聊天记录读取失败")
    })
    getHistorySign()

    comments.value = [
      ...comments.value,
      userobject
    ];
  
    nextTick(()=> {
      let container = document.querySelector('.list');
      if(container) {
        container.scrollTop = container.scrollHeight;
      } 
    })

    options.messages.push({
      role: "user",
      content: `${Prompt}\n`
    })

 
    if(cloneDeep(comments.value[comments.value.length - 2])){ 
      options.questions = Prompt +' '+ cloneDeep(comments.value[comments.value.length - 2].content) // 搜索的内容
    } else {
      options.questions = Prompt // 搜索的内容
    }
    options.question = Prompt // 提问的问题
    options.datatime = datatime
    options.config.model = chatModel.value

    store.state.ai.socket.send(JSON.stringify(options));// 搜索
    comments.value = [
      ...comments.value,
      {
        author: 'OpenAI',// 注释作者的元素
        avatar: 'src/assets/static/ChatGPT.svg',// 头像
        content: '',// 言论
        datetime: new Date().toLocaleString(),// 时间
      },  
    ];

  
    submitting.value = false;
  
  };
  
  const handleKeyDown = (event: any) => {
    if (event.key === 'Enter' && !event.shiftKey) {// Enter，并且没有按下 Shift 键
      handleSubmit();
      event.preventDefault(); // 阻止表单提交
    }
  }

  // 链接数据库搜索
  const switchConnectDatabase = (value: boolean) => {
    connectLoading.value = true
    if (value) {
      if(!store.state.ai.socket) {
        connectDatabase.value = false;
        localforage.setItem(`${username}_database`, false)
        message.error("数据库链接失败")
        connectLoading.value = false
        return
      }
      localforage.setItem(`${username}_database`, true)
      options.type = "OpenAISendData"// 链接数据库进行搜索
      options.embeddingModel = "text-embedding-3-small"
    } else {
      connectDatabase.value = false;
      localforage.setItem(`${username}_database`, false)
      options.type = "OpenAISend"// 不链接数据库搜索
      delete options.embeddingModel
    }
    connectLoading.value = false
  };

  const baseUrl = import.meta.env.VITE_REACT_APP_WEBSOCKET_URL;
  const socketUrl = `${baseUrl}/${store.state.user.token}`;
  let socket = new WebSocket(socketUrl); // 初始化为null，表示未连接

  socket.onopen = () => {
    store.commit("ai/updateSocket", socket);
    if(username === null || username === '') {// 浏览器刷新的话store会被清空
      store.dispatch("user/getinfo", {
        success(rse) {
          username = cloneDeep(rse.username)
          initChatHistory()
          initDatabase()
        },
        error(error) {
          loading.value = false
          message.error("获取用户信息失败",error.message)
        }
      })
      
    } else {// 存在用户名，直接初始化
      initDatabase()
    }
  };

  socket.onerror = (error) => {
    connectLoading.value = false
    console.error("WebSocket error:", error);
  };

  socket.onmessage = (msg) => {
    if (msg.data === "[DONE]") {// 消息返回结束了，否则会出现bug
      // 更新时间
      comments.value[comments.value.length - 1].datetime = new Date().toLocaleString()
      finish()
      return 
    }
    const text = msg.data;
    try {
      const json = JSON.parse(text) as IChoices;
      const delta = json.choices[0]?.delta?.content;
      if (delta) {
        remainText += delta;
        comments.value[comments.value.length - 1].content += delta;
        let container = document.querySelector('.list');
        if(container) {
          container.scrollTop = container.scrollHeight;
        } 
      }
    } catch (e) {
      console.error("[Request] parse error", text);
    }
  }

  socket.onclose = () => {
    connectDatabase.value =false
  }

  const initChatHistory = () => {
    localforage.getItem(`${username}_sign`).then((response) => {
      if(response === null) {
        // 对聊天记录初始化标识
        localforage.setItem(`${username}_sign`, 0)
      }
    }).catch((error) => {
      loading.value = false
      console.log("读取聊天记录标识失败",error)
    })

    localforage.setItem(`${username}_History`, [])// 无论有没有，直接初始化

    getHistory({headers: {Authorization: "Bearer " + store.state.user.token}}).then((res) => {
      const comment: Comment[] = res.data as unknown as Comment[];
      comments.value = cloneDeep(comment);
      nextTick(()=> {
        let container = document.querySelector('.list');
        if(container) {
          container.scrollTop = container.scrollHeight;
        } 
      })
      loading.value = false
    }).catch((error) => {
      loading.value = false
      console.log("获取聊天记录失败！",error)
    })
  }

  const initDatabase = () => {
    localforage.getItem(`${username}_database`).then((response) => {
      if(response === null) {
        // 对聊天记录初始化标识
        localforage.setItem(`${username}_database`, false)
      } else {
        connectDatabase.value = response as boolean
        if(response) {
          options.type = "OpenAISendData"// 链接数据库进行搜索
          options.embeddingModel = "text-embedding-3-small"
        }
      }
    }).catch((error) => {
      loading.value = false
      console.log("数据库连接标识失败",error)
    })

    // localforage.getItem(`${username}_model`).then((response) => {
    //   if(response === null) {
    //     // 模型
    //     localforage.setItem(`${username}_model`, false)
    //   } else {
    //     connectDatabase.value = response as boolean
    //     if(response) {
    //       options.type = "OpenAISendData"// 链接数据库进行搜索
    //       options.embeddingModel = "text-embedding-3-small"
    //     }
    //   }
    // }).catch((error) => {
    //   loading.value = false
    //   console.log("数据库连接标识失败",error)
    // })
  }

  onUnmounted(() => {
    socket.close()
    connectLoading.value = false
    store.commit("ai/updateSocket", null)
  })

  onMounted(() => {
    loading.value = true
    if(username === null || username === '') {// 浏览器刷新的话store会被清空
      store.dispatch("user/getinfo", {
        success(rse) {
          username = cloneDeep(rse.username)
          initChatHistory()
        },
        error(error) {
          loading.value = false
          message.error("获取用户信息失败",error.message)
        }
      })
    } else {// 存在用户名，直接初始化
      initChatHistory()
      initDatabase()
    }
  })
</script>
  
<style lang="less" scoped>
  .userInput {
    display: flex;
    flex-direction: column;
  }
  
  .onecenter {
    max-height: calc(100vh - 7.7vh);
    display: flex;
    flex-direction: column;
    overflow-y: hidden;
    overflow-x: hidden;
    margin: 0 10px;
    .connectStatus {
      flex: 1;
      display: flex;
      justify-content: end;
      margin: 10px 10px;
      .database-status {
        font-family: Arial, sans-serif; /* 设置字体 */
        font-size: 16px; /* 设置字体大小 */
        font-weight: bold; /* 设置字体粗细 */
        color: #333; /* 设置字体颜色 */
      }
      .selectModel {
        font-size: 17px;
      }
    }
  }
  
  .list {
    flex: 5;
    width: 100%;
    max-height: 70dvh;
    min-height: 50dvh;
    overflow-y: auto;
    overflow-x: hidden;
    scroll-behavior: smooth; /* 平滑滚动效果 */
    .list-item {
      max-width: 100%;
      padding: 6px 12px;
      display: flex;
      .mirror {
        .ant-comment-inner {
          flex-direction: row-reverse;
        }
      }
    }
    .aquamarine {
      background-color: aliceblue;
    }
    .default-color {
      /* background-color: rgb(148, 252, 200); */
      background-color: aquamarine;
    }
  }
  
  .inputContent {
    flex: 3;
    display: flex;
    align-items: end;
    .inputBody {
      flex: 9;
    }
    .subminButton {
      flex: 1;
      margin: 3px 10px;
    }
  }

  :deep( .ant-select-selector ) {
    font-size: 17px;
  }
  :deep(.ant-switch.ant-switch-checked) {
    background: #626aef;
  }
  :deep(.ant-switch.ant-switch-checked):hover:not(.ant-switch-disabled)  {
    background: #626aef;
  }

  .inputComment {
    :deep( .ant-comment-inner ) {
      padding: 14px 0px;
    }
  }
</style>
  