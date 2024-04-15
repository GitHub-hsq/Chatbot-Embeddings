<template>
    <LogIn ref="resetDatas" :isRegister="true" :titleType="'用户注册'" />
</template>
<script lang="ts" setup>
import LogIn from '../../../components/LogIn.vue';
import { nextTick, ref } from 'vue';

const resetDatas = ref()

nextTick(() => {
    resetDatas.value?.resetForm()// 重置表单
})
</script>

<style lang="less" scoped>
</style>
  
  