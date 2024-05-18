<template>
    <div v-html="compiledMarkdown" class="markdown-body"></div>
</template>

<script lang="ts" setup>
import { ref, onMounted, defineProps } from 'vue';
import { marked } from 'marked';  // 使用命名导出
import hljs from 'highlight.js';
import 'highlight.js/styles/github.css'; // 引入 highlight.js 的 GitHub 风格的样式
import 'github-markdown-css'; // 引入 GitHub Markdown 样式
  
// 设置marked选项
marked.setOptions({
highlight: function(code, lang) {
    const language = hljs.getLanguage(lang) ? lang : 'plaintext';
    return hljs.highlight(code, { language }).value;
},
});

// 定义props
const props = defineProps({
markdownText: {
    type: String,
    required: true,
    default:'# 我是老大'
},
});

const compiledMarkdown = ref('');

onMounted(async () => {
const markdownText = props.markdownText;
compiledMarkdown.value = marked(markdownText);
});
</script>

<style>
@import 'github-markdown-css';  /* 引入 GitHub Markdown 样式 */

.markdown-body {
box-sizing: border-box;
min-width: 230px;
margin: 0 auto;
background-color: #fff;
color: #333;
}

.markdown-body pre {
padding: 16px;
overflow: auto;
font-size: 85%;
line-height: 1.45;
background-color: #137de6;
border-radius: 3px;
}

.markdown-body code {
padding: 2px 4px;
font-size: 85%;
background-color: rgba(0, 0, 0, 0.25);
border-radius: 3px;
}
</style>
  