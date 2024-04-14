<template>
    <h1>开发文档</h1>
    <VueMarkdown :source="markdownContent"></VueMarkdown>
</template>

<script lang='ts' setup>
import { ref } from 'vue';
import VueMarkdown from 'vue-markdown'


let markdownContent = ref('# Hello, Markdown!');
</script>

<style scoped>

</style>