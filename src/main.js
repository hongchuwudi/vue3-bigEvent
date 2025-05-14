//  vue3的入口文件
import { createApp } from 'vue'
import App from './App.vue'
//  pinia 是一个vue3的状态管理库
import pinia from '@/stores/index.js'
//  路由
import router from './router'
//  静态文件导入
import './assets/main.scss'
//  import {} from xxx 用于导入一个模块
//  import xxx from xxx 用于导入一个模块
//  两者的区别在于是否需要解构

const app = createApp(App)
//  createPinia() 用于创建一个pinia实例
//  use 用于使用一个插件
//  persist 用于持久化存储数据
app.use(pinia)
app.use(router)
//  mount是挂载点
app.mount('#app')
