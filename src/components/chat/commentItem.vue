<template>
    <div class="bodySubject" v-if="messageType === 'Role'">
        <!-- 头像部分 -->
        <div slot="avatar" class="avatar">
            <a-avatar :src="avatar" alt="Han Solo" />
        </div>
        <!-- 内容部分 -->
        <div slot="conter" class="conter" :style="{width: textareaWidth}">
            <div slot="conter-author" class="conter-author">
                <span slot="author-name" class="ant-comment-content-author-name">{{ authorName }} </span>
                <span slot="author-time" class="ant-comment-content-author-time">{{ authorTime }} </span>
            </div>
            <div slot="conter-detail" class="conter-detail">
                <a-card :bordered="false" class="card-center" style="width: 100%;">
                    <a-card-meta style="width: 100%;font-size: 15px !important;">
                        <template #description>
                            <a-textarea ref="textareaRef" v-bind:value="content" style="color: #f9f9f9; padding: 0; pointer-events: none;" :bordered="false" autoSize></a-textarea>

                        </template>
                    </a-card-meta>
                </a-card>
            </div>
        </div> 
    </div>

    <div class="openAIBodySubject" v-if="messageType === 'OpenAI'">
        <!-- 头像部分 -->
        <div slot="openAIavatar" class="openAIavatar">
            <span class="ant-avatar ant-avatar-circle ant-avatar-image css-dev-only-do-not-override-1hsjdkk">
                <img style="width: 30.4px; height: 30.4px; transform: translateX(1px);" src="../../assets/static/ChatGPT.svg" alt="加载失败！"/>
            </span>
        </div>
        <!-- 内容部分 -->
        <div slot="openAIconter" class="openAIconter" :style="{width: OpenAItextareaWidth}">
            <div slot="openAI-conter-author" class="openAI-conter-author">
                <span slot="openAI-author-name" class="openAI-author-name">{{ openAIauthorName }} </span>
                <span slot="openAI-author-time" class="openAI-author-time">{{ openAIauthorTime }} </span>
            </div>
            <div slot="openAI-conter-detail" class="openAI-conter-detail">
                <a-card :bordered="false" class="openAI-card-center" style="width: 100%;min-width: 230px;">
                    <a-card-meta style="width: 100%;">
                        <template #description>
                            <!-- <a-textarea ref="openAITextareaRef" v-bind:value="openAIcontent" style="padding: 0; pointer-events: none;" :bordered="false" autoSize></a-textarea> -->
                            <div v-html="compiledMarkdown" class="markdown-body"></div>
                        </template>
                    </a-card-meta>
                </a-card>
            </div>
        </div> 
    </div>

</template>

<script lang='ts' setup>
import { ref, computed } from 'vue'
import { marked, Renderer } from 'marked';  // 使用命名导出
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'; // 引入 highlight.js 的 GitHub 风格的样式
import 'github-markdown-css'; // 引入 GitHub Markdown 样式

const props = defineProps({
    messageType: {
        type: String,
        default: 'OpenAI'
    },
    avatar: {
        type: String,
        default: 'https://p1-arco.byteimg.com/tos-cn-i-uwbnlip3yd/3ee5f13fb09879ecb5185e440cef6eb9.png~tplv-uwbnlip3yd-webp.webp'
    },
    authorName: {
        type: String,
        default: '大帅比'
    },
    authorTime: {
        type: String,
        default: new Date().toLocaleString()
    },
    content: {
        type: String,
        default: ''
    },
    openAIauthorName: {
        type: String,
        default: 'OpenAI'
    },
    openAIauthorTime: {
        type: String,
        default: new Date().toLocaleString()
    },
    openAIcontent: {
        type: String,
        default: '...'
    },
})

const textareaRef = ref(null);
const openAITextareaRef = ref(null);


// 使用 marked 自定义渲染器设置代码高亮
const renderer = new Renderer();
renderer.code = (code: string, lang: string) => {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return `<pre><code class="hljs ${language}">${hljs.highlight(code, { language }).value}</code></pre>`;
};

marked.use({ renderer });

const compiledMarkdown = computed(() => marked(props.openAIcontent))

// 创建一个计算属性来根据内容长度调整宽度
const textareaWidth = computed(() => {
    const baseWidth = (props.authorName.length + 3*props.authorTime.length/5) * 14; // 基础宽度为用户名和时间的长度
    const charWidth = 15; // 字体大小为 14px
    const maxChars = 55;// 字数节点
    const length = props.content.length;
    if (length <= maxChars) {// 如果字数少于55
        if((length * charWidth) + 40 < baseWidth) {
            return `${baseWidth}px`
        } else {
            return `${length * charWidth + 40}px`;
        }
    }
    return '70%'; // 超过 55 个字符时，宽度为 70%
});

// 创建一个计算属性来根据内容长度调整宽度
const OpenAItextareaWidth = computed(() => {
    const baseWidth = (props.openAIauthorName.length + props.openAIauthorTime.length/2) * 14; // 基础宽度为用户名和时间的长度
    const charWidth = 15; // 字体大小为 14px
    const maxChars = 65;// 字数节点
    const length = props.openAIcontent.length;
    if (length <= maxChars) {// 如果字数少于55
        if((length * charWidth) + 40 < baseWidth) {
            return `${baseWidth}px`
        } else {
            return `${length * charWidth + 30}px`;
        }
    }
    return '70%'; // 超过 55 个字符时，宽度为 70%
});

</script>

<style lang="less" scoped>
.bodySubject {
    width: 100%;
    display: flex;
    flex-direction: row-reverse;
    .avatar {
        margin-left: 12px;
    }
    .conter {
        max-width: 70%;
        font-size: 15px;
        .conter-author {
            display: flex;
            flex-wrap: nowrap;
            flex-direction: row-reverse;
            margin-bottom: 4px;
            
            .ant-comment-content-author-name {
                padding-left: 8px;
                color: rgba(0, 0, 0, 0.45);
            }
            .ant-comment-content-author-time {
                padding-left: 8px;
                color: rgba(0, 0, 0, 0.25);
            }
        }
        .conter-detail {
            width: 100%;
            .card-center {
                padding: -10px;
                width: 100%;
                /* background-color: rgb(148, 252, 200); */
                // background-color: aquamarine;
                background-color: #626aef;

            }
        }
    }

}

.openAIBodySubject {
    display: flex;
    width: 100%;
    .openAIavatar {
        margin-right: 12px;
    }
    .openAIconter {
        max-width: 70%;
        font-size: 15px;
        .openAI-conter-author {
            display: flex;
            flex-wrap: nowrap;
            margin-bottom: 4px;
            .openAI-author-name {
                padding-right: 8px;
                color: rgba(0, 0, 0, 0.45);
            }
            .openAI-author-time {
                padding-right: 8px;
                color: rgba(0, 0, 0, 0.25);
            }
        }
    }
}

:deep(.ant-card-body) {
    padding: 15px 15px;
}

@import 'github-markdown-css';  /* 引入 GitHub Markdown 样式 */

.markdown-body {
  box-sizing: border-box;
  min-width: 210px;
  margin: 0 auto;
  background-color: #fff;
  color: #333;
  font-size: 15px;
}

.markdown-body pre {
  overflow: auto;
  font-size: 85%;
  line-height: 1.45;
  border-radius: 3px;
}

:deep(pre) {
    background-color: #fff;
}

:deep(code) {
  padding: 2px 4px;
  font-size: 85%;
  background-color: rgba(27,31,35,.05);
  border-radius: 3px;
  margin: 0 0px;
}

</style>