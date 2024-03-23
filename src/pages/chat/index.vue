<template>
    <div class="onecenter">
      <a-space class="connectStatus">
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
        id="scroller"
      >
        <template #renderItem="{ item }">
          <a-list-item class="list-item">
            <a-comment
              v-if="item.author === 'OpenAI'"
              :author="item.author"
              :datetime="item.datetime"
              style="width: 100%;"
            >
              <template #avatar>
                <img :src="item.avatar" class="avatarIMG">
              </template>
              <template #content>
                <a-card :bordered="false" :class="{'aquamarine': item.author === 'OpenAI', 'default-color': item.author !== 'OpenAI'}">
                  <a-card-meta>
                    <template #description>
                      <a-textarea v-bind:value="item.content" :bordered="false" auto-size></a-textarea>
                    </template>
                  </a-card-meta>
                </a-card>
              </template>
            </a-comment>
            <a-comment
              v-else
              :author="item.author"
              :datetime="item.datetime"
              style="width: 100%;"
              :class="{'mirror': item.author === 'OpenAI'}" 
            >
              <template #avatar>
                <img :src="item.avatar" class="avatarIMG">
              </template>
              <template #content>
                <a-card :bordered="false" :class="{'aquamarine': item.author === 'OpenAI', 'default-color': item.author !== 'OpenAI'}">
                  <a-card-meta>
                    <template #description>
                      <a-textarea v-bind:value="item.content" :bordered="false" auto-size></a-textarea>
                    </template>
                  </a-card-meta>
                </a-card>
              </template>
            </a-comment>
          </a-list-item>
        </template>
      </a-list>
  
      <a-comment>
        <template #avatar>
          <a-avatar src="https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp" alt="Han Solo" />
        </template>
        <template #content>
          <a-form-item>
            <a-textarea v-model:value="value" placeholder="请输入" @keydown="handleKeyDown" :auto-size="{ minRows: 2, maxRows: 5 }" style="max-width:90%" />
            <a-button style="margin-left: 20px;" html-type="submit" :loading="submitting" type="primary" @click="handleSubmit">
              提交
            </a-button>
          </a-form-item>
        </template>
      </a-comment>
  
    </div>
  </template>
  
  <script setup lang="ts">
  import { nextTick, onUnmounted, ref } from 'vue'
  import { EventStreamContentType, fetchEventSource } from "@microsoft/fetch-event-source";
  import type { ChatOptions, IChoices } from '../typings/types';
  import { prettyObject, getHeaders } from "../utils/format";
  import { message } from 'ant-design-vue';
  
  import { useStore, Store } from 'vuex';
  
  type Comment = Record<string, string>;

  const store = useStore();
  
  const comments = ref<Comment[]>([]);// 评论列表
  const submitting = ref<boolean>(false);// 提交按钮是否可用
  const value = ref<string>('');// 评论内容
  const outMessages = ref<any>('');
  const connectDatabase = ref<Boolean>(false);// 链接数据库
  const connectLoading = ref<Boolean>(false);
  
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
      model: "gpt-3.5-turbo",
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
        avatar: 'https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp',// 头像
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
      store.state.ai.socket.send(JSON.stringify(options));// 搜索
      comments.value = [
        ...comments.value,
        {
          author: 'OpenAI',// 注释作者的元素
          avatar: 'https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp',// 头像
          content: '',// 言论
          datetime: new Date().toLocaleString(),// 时间
        },  
      ];
    }
  
  //  await chat(options, outMessages);//提问
  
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

  const socketUrl = `ws://localhost:3000/websocket/${store.state.user.token}`;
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
    margin: 0 10px;
    .connectStatus {
      display: flex;
      justify-content: end;
      margin: 10px 10px;
      .database-status {
        font-family: Arial, sans-serif; /* 设置字体 */
        font-size: 16px; /* 设置字体大小 */
        font-weight: bold; /* 设置字体粗细 */
        color: #333; /* 设置字体颜色 */
      }
    }
  }
  
  .list {
    width: 100%;
    max-height: 75dvh;
    min-height: 50dvh;
    margin-top: 10px;
    overflow-y: auto;
    overflow-x: hidden;
    scroll-behavior: smooth; /* 平滑滚动效果 */
    .list-item {
      max-width: 70%;
      display: flex;
      .mirror > div{
        direction: row-reverse;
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
  
  </style>
  