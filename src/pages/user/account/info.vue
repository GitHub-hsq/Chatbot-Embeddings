<template>
    <div class="info-body">
        <div class="info-article">
            <img src="https://picx.zhimg.com/v2-5c1e3043809e42d07844ed024e3af6e8_1440w.jpg?source=32738c0c" alt="背景加载失败">
            <div class="info-article-footer">
                <div class="footer-left">
                    <span style="font-size: 22px;">{{ username }}</span>
                    <span style="color: rgb(219 91 91);">{{ describe }}</span>
                </div>
                <div v-if="!isEditmouse" @mouseover="handleMouseOver" class="footer-right">
                    <span ><img style="width: 40px;" src="@/assets/static/edit.svg" alt="编辑加载失败"></span>
                </div>
                <div v-else @click="handleClickEdit" @mouseleave="handleMouseLeave" class="footer-right-in">
                    <span ><img style="width: 40px;" src="@/assets/static/editin.svg" alt="编辑加载失败"></span>
                </div>
            </div>
        </div>
    </div>

</template>

<script lang="ts" setup>
import { computed, ref } from 'vue';
import { useStore } from 'vuex';

const store = useStore();
const { photo, username, describe } = store.state.user;

let isEditmouse = ref<boolean>(false)
let isEditClick = ref<boolean>(false)

const handleMouseOver = () => {
    isEditmouse.value = true;
}
const handleMouseLeave = () => {
    isEditmouse.value = false;
}

const handleClickEdit = () => {
    isEditmouse.value = true;
}
const isEditSubmit = () => {
    isEditmouse.value = false;
}

</script>

<style lang="less"scoped>
.info-body {
    max-height: calc(100vh - 7.7vh);
    width: 100vw;
    padding: 13px 10%;
    overflow: hidden;
    display: flex;
    justify-content: center;
    align-items: center;
    .info-article {
        min-height: 37vh;
        width: 100%;
        display: flex;
        flex-direction: column;
        justify-content: end;
        .info-article-footer {
            display: flex;
            padding: 10px 5%;
            background-color: #fff;
            .footer-left {
                display: flex;
                flex-direction: column;
                align-items: start;
                flex: 15;
            }
            .footer-right {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .footer-right-in {
                flex: 1;
                display: flex;
                align-items: center;
                justify-content: center;
                cursor: pointer;
            }
        }
    }
}
</style>