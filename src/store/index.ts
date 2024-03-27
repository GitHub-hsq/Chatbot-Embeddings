import { createStore } from 'vuex'
import ModuleUser from './user'
import ModuleLogin from './login'
import OpenAI from './OpenAI'
import NavBar from './navbarStyle'

export default createStore({
  state: {
    // 定义状态
  },
  mutations: {
    // 定义 mutations
  },
  actions: {
    // 定义 actions
  },
  modules: {
    // 可以将不同模块的 store 拆分到单独的文件中
    user: ModuleUser,
    login: ModuleLogin,
    ai: OpenAI,
    navbar: NavBar,
  }
})
