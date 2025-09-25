import { useUserStore } from '@/stores/modules/user'
import axios from 'axios'
import router from '@/router'
import { ElMessage } from 'element-plus'
//  baseURL 是一个基础地址
const baseURL = 'https://big-event-vue-api-t.itheima.net'
//  instance 是一个axios实例
//  axios.create() 用于创建一个axios实例
//  通过这个实例可以发送请求
//  这个函数接收一个对象作为参数
//  这个对象中可以配置一些属性
//  这一部分一般不会出错
const instance = axios.create({
  //  TODO:1. 基础地址,超时时间
  baseURL,
  timeout: 100000
})
//  请求拦截器
//  请求拦截器是在发送请求之前执行的
//  可以在这里对请求进行一些处理
instance.interceptors.request.use(
  (config) => {
    //  TODO:2. 携带token
    const userStore = useUserStore()
    if (userStore.token) {
      //  config是一个对象,这个对象中有一个headers属性
      //  headers属性是一个对象,这个对象中可以配置请求头
      //  Authorization 是一个请求头,用于携带token
      config.headers.Authorization = userStore.token
    }
    return config
  },
  (err) => Promise.reject(err)
)
//  响应拦截器
//  响应拦截器是在接收到响应之后执行的
//  可以在这里对响应进行一些处理
instance.interceptors.response.use(
  (res) => {
    if (res.data.code === 0) {
      return res
    }
    ElMessage({ message: res.data.message || '服务异常', type: 'error' })
    return Promise.reject(res.data)
  },
  (err) => {
    //  TODO:5. token失效 处理401 权限不足,token过期 => 拦截登录
    ElMessage({ message: err.response.data.message || '服务异常', type: 'error' })
    console.log(err)
    if (err.response?.status === 401) {
      router.push('/login')
    }
    return Promise.reject(err)
  }
)

export default instance
export { baseURL }
