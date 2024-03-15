import { login } from "./api"

export default {
  namespaced: true,
  state: {
    // 定义状态
    id: "",
    username: "",
    photo: "",
    token: "",
    is_login: false
  },
  mutations: {
    // 定义 mutations
    updateUser(state, user) {
      state.username = user.username
      state.id = user.id
      state.photo = user.photo
      state.is_login = user.is_login
    },
    updateToken(state, token) {
      state.token = token
    }
  },
  actions: {
    // 定义 actions
    async login(context, data) {
      try {
        const response = await login({'username': data.data.username, 'password': data.data.password})
        if(response.data === "success") {
          // 登录成功
          const user = response.data // 假设返回的数据中包含用户信息
          context.commit("updateUser", user)
          context.commit("updateToken", user.token)
          data.success(response);
        }else {
          data.error(response);
        }

      } catch (error) {
        // 登录失败
        data.error(error);
        throw error // 将错误继续抛出，以便在调用处进行处理
      }
    },
  },
  // 用于将state中的数据进行加工
  getters: {
    bigSum(state) {
      return state.sum*10+5-2;
    }
  },
}
