import router from "@/router"
import { login, register, getinfo, editUserInfo } from "./api"
import { da } from "element-plus/es/locale"

export default {
  namespaced: true,
  state: {
    // 定义状态
    id: "",
    username: "",
    persona: "",
    photo: "",
    signature: "",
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
      state.signature = user.signature
      state.persona = user.persona
    },
    updateToken(state, token) {
      state.token = token
    },
    logout(state) {
      state.id = ''
      state.username = ''
      state.photo = ''
      state.token = ''
      state.is_login = false,
      state.signature = '',
      state.persona = ""
    }
  },
  actions: {
    // 定义 actions
    async login(context, data) {// 登录
      try {
        const response = await login(data.data)
        if(response.data.message === "success") {
          // 登录成功
          const user = response.data
          context.commit("updateToken", user.token)
          localStorage.setItem("jwt_token", user.token)
          data.success(response.data);
        }else {
          data.error(response);
        }

      } catch (error) {
        // 登录失败
        data.error(error);
      }
    },
    async register(context, data) {// 注册
      try {
        const response = await register(data.data)
        if(response.data.message === "success") {
          // 注册成功
          data.success(response);
        }else {
          data.error(response.data);
        }

      } catch (error) {
        // 注册失败
        data.error(error.data);
      }
    },
    async getinfo(context, data) {
      try {
        const response = await getinfo({headers: {Authorization: "Bearer " + context.state.token}})
        if(response.data.message === "success") {
          context.commit("updateUser", {...response.data, is_login: true });
          data.success(response.data)
        }else {
          data.error(response.data)
        }

      } catch (error) {
        console.log("自动登录失败")
        data.error(error.data)
      }
    },
    async editUserInfo(context, data) {
      try {
        const response = await editUserInfo(data.data, {headers: {Authorization: "Bearer " + context.state.token}})
        if(response.data.status === "success") {
          data.success(response.data)
        }else {
          data.error(response.data)
        }

      } catch (error) {
        data.error(error.data)
      }
    },
    logout(context) {
      context.commit("logout")
      localStorage.removeItem("jwt_token")
      router.push('/')
    }
  },
  // 用于将state中的数据进行加工
  getters: {
    bigSum(state) {
      return state.sum*10+5-2;
    }
  },
}
