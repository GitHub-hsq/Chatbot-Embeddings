<template>
    <div class="onecenter">

      <a-space class="connectStatus">
        <div class="selectModel">
          <a-select
            ref="selectModelRef"
            :bordered="false"
            v-model:value="chatModel"
            style="min-width: 130px;"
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
            <a-button class="subminButton" html-type="submit" :loading="submitting" type="primary" @click="handleSubmit">
              提交
            </a-button>
          </div>
        </template>
      </a-comment>
  
    </div>
</template>

<script setup lang="ts">
import { nextTick, onUnmounted, ref, computed } from 'vue'
import { EventStreamContentType, fetchEventSource } from "@microsoft/fetch-event-source";
import type { ChatOptions, IChoices } from '../typings/types';
import type { SelectProps } from 'ant-design-vue';
import { prettyObject, getHeaders } from "../utils/format";
import { message } from 'ant-design-vue';
import { useStore, Store } from 'vuex';
import type { MenuProps } from 'ant-design-vue';
import commentItem from '../../components/chat/commentItem.vue';
  
type Comment = Record<string, string>;

const store = useStore();
const selectModelOptions = ref<SelectProps['options']>([
  {
    value: 'gpt-3.5-turbo',
    label: 'gpt-3.5-turbo',
  },
  {
    value: 'gpt-3.5-plus',
    label: 'gpt-3.5-plus',
  },
  {
    value: 'gpt-4',
    label: 'gpt-4',
  },
  {
    value: 'gpt-4-all',
    label: 'gpt-4-all',
  },
])

const chatModel = ref<string>('gpt-3.5-turbo');
const submitting = ref<boolean>(false);// 提交按钮是否可用
const value = ref<string>('');// 评论内容
const outMessages = ref<any>('');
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
  //   author: '捉着',// 注释作者的元素
  //   avatar: AiavatarUrl.value,// 头像
  //   content: '作者是无敌大帅比，LLM-based Agent 指的是基于 Large Language Model（大型语言模型）的代理（Agent）。这种代理系统利用强大的预训练语言模型（如 GPT 系列、BERT 等）作为其核心，以执行特定任务或与用户进行交互。这些代理系统通常具有自然语言处理能力，能够理解和生成自然语言文本。',// 言论
  //   datetime: new Date().toLocaleString(),// 时间
  // },  
]);// 评论列表

let finished = false;
let responseText = "";
let remainText = "";
const chatPath = 'https://api.juheai.top/v1/chat/completions';// 正常问答

const options: ChatOptions = {
  type: 'OpenAISend',// 默认不连接数据库
  messages: [ 
    // {
    //   role: "user",
    //   content: "你觉得当人超越光速会发生什么？\n"
    // }
  ],
  config: {
    stream: true,
    model: chatModel.value,
    temperature: 0.5,
    presence_penalty: 0,
    frequency_penalty: 0,
    top_p: 1
  }
}
  
  function chat(options: ChatOptions, outMessages: any) {
    const messages = options.messages.map((v) => ({
      role: v.role,
      content: v.content,
    }));
  
    const requestPayload = {
      messages,
      stream: options.config.stream,
      model: options.config.model,
      temperature: options.config.temperature,
      presence_penalty: options.config.presence_penalty,
      frequency_penalty: options.config.frequency_penalty,
      top_p: options.config.top_p,
      // max_tokens: Math.max(modelConfig.max_tokens, 1024),
      // Please do not ask me why not send max_tokens, no reason, this param is just shit, I dont want to explain anymore.
    };
  
    const chatPayload = {
      method: "POST",
      body: JSON.stringify(requestPayload),
      // signal: controller.signal,
      headers: getHeaders(),
    };
  
    fetchEventSource(chatPath, {
      ...chatPayload,
      async onopen(res:any) {
        const contentType = res.headers.get("content-type");
        if (contentType?.startsWith("text/plain")) {
          responseText = await res.clone().text();
          return finish();
        }
        if (
          !res.ok ||
          !res.headers
            .get("content-type")
            ?.startsWith(EventStreamContentType) ||
          res.status !== 200
        ) {
          const responseTexts = [responseText];
          let extraInfo = await res.clone().text();
          try {
            const resJson = await res.clone().json();
            extraInfo = prettyObject(resJson);
          } catch {}
  
          if (res.status === 401) {
            responseTexts.push('Unauthorized');
          }
  
          if (extraInfo) {
            responseTexts.push(extraInfo);
          }
  
          responseText = responseTexts.join("\n\n");
  
          return finish();
        }
        // 建立连接后先添加一个占位，后续再填写返回信息
        comments.value = [
          ...comments.value,
          {
            author: 'OpenAI',// 注释作者的元素
            avatar: 'https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp',// 头像
            content: '',// 言论
            datetime: new Date().toLocaleString(),// 时间
          },  
        ];
      },
      onmessage(msg) {
        if (msg.data === "[DONE]") {// 消息返回结束了，否则会出现bug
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
      },
      onclose() {
        finish()
      },
      onerror(e:any) {
        options.onError?.(e);
        throw e;
      },
      openWhenHidden: true
    });
  }
  
  const finish = () => {
    options.messages.push({
      role: "assistant",
      content: `${remainText}\n`
    })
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
  
    comments.value = [
      ...comments.value,
      {
        author: '作者署名',// 注释作者的元素
        avatar: AiavatarUrl.value,// 头像
        content: Prompt,// 言论
        datetime: new Date().toLocaleString(),// 时间
      }, 
      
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

    if(store.state.ai.socket) {
      if(connectDatabase) {
        options.question = Prompt
      }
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
    }
  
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
        message.error("数据库链接失败")
        connectLoading.value = false
        return
      }
      options.type = "OpenAISendData"// 链接数据库进行搜索
      options.embeddingModel = "text-embedding-3-small"
    } else {
      options.type = "OpenAISend"// 不链接数据库搜索
      delete options.embeddingModel
    }
    connectLoading.value = false
  };

  const baseUrl = import.meta.env.VITE_REACT_APP_WEBSOCKET_URL;
  console.log("websockte的API是:", baseUrl)
  const socketUrl = `${baseUrl}/${store.state.user.token}`;
  let socket = new WebSocket(socketUrl); // 初始化为null，表示未连接

  socket.onopen = () => {
    store.commit("ai/updateSocket", socket);
    console.log("连接websocket成功", socket);
  };

  socket.onerror = (error) => {
    connectLoading.value = false
    console.error("WebSocket error:", error);
  };

  socket.onmessage = (msg) => {
    if (msg.data === "[DONE]") {// 消息返回结束了，否则会出现bug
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
    console.log("WebSocket链接关闭了", store.state.ai.socket)
  }
  
  // 创建一个计算属性来根据内容长度调整宽度
  const textareaWidth = computed(() => {
      const baseWidth = (('OpenAI').length + new Date().toLocaleString().length/2) * 14; // 基础宽度为用户名和时间的长度
      const charWidth = 14; // 字体大小为 14px
      const maxChars = 55;// 字数节点
      const length = remainText.length;// AI回答的内容
      if (length <= maxChars) {// 如果字数少于55
          return `${length * charWidth + baseWidth}px`;
      }
      return '70%'; // 超过 55 个字符时，宽度为 70%
  });

  const handleInput = (text) => {

  }

  onUnmounted(() => {
    socket.close()
    connectLoading.value = false
    store.commit("ai/updateSocket", null)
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

  .inputComment {
    :deep( .ant-comment-inner ) {
      padding: 14px 0px;
    }
  }
</style>
  