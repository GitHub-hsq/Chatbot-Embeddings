import { login } from "./api"

export default {
    namespaced: true,
    state: {
        // 定义状态
        socket: null,
        connectDatabase: false,// 是否链接数据库
    },
    mutations: {
        // 定义 mutations
        updateSocket(state, socket) {// 链接成功后更新socket
            state.socket = socket;
        },
        updateConnectDatabase(state, value) {// 链接数据库搜索
            state.socket = value;
        }
    },
    actions: {
        // 定义 actions
    },
    // 用于将state中的数据进行加工
    getters: {
    },
}
