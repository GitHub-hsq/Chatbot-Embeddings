<template>
    <div class="info-body">
        <a-card hoverable style="width: 300px">
            <template #cover>
                <img
                alt="example"
                src="https://gw.alipayobjects.com/zos/rmsportal/JiqGstEfoWAOHiTxclqi.png"
                />
            </template>
            <!-- 下面这是操作列表 -->
            <template #actions>
                <setting-outlined key="setting" />
                <edit-outlined key="edit" />
                <ellipsis-outlined key="ellipsis" />
            </template>
            <a-card-meta :title="store.state.user.username" description="人生若只如初见，何事秋风悲画扇.">
                <template #avatar>
                <a-avatar :src="store.state.user.photo" />
                </template>
            </a-card-meta>
        </a-card>
    </div>

</template>

<script lang="ts" setup>
import { SettingOutlined, EditOutlined, EllipsisOutlined } from '@ant-design/icons-vue';
import { useStore } from 'vuex';

const store = useStore();

</script>

<style scoped>
.info-body {
    max-height: calc(100vh - 7.7vh);
    padding: 10px;
    display: flex;
    justify-content: center;
    align-items: center;
}
</style>