import { userGetInfoService } from "@/api/user"
import { defineStore } from "pinia"
import { ref } from "vue"
//  用户模块 token setToken getToken removeToken
// denfineStore 会返回一个对象
// 1. 通过defineStore定义一个store
// 2. denfineStore 的两个参数
//    - 第一个参数是一个字符串，用于标识这个store
//    - 第二个参数是一个函数，函数中返回一个对象，这个对象就是我们的store
// 3. 这个store对象可以包含我们需要的属性和方法
export const useUserStore = defineStore('big-user', () => {
  //  ref 是  vue3 提供的一个响应式数据的方法
  //  使用ref前要进行导包,否则无法使用
  //  它其实是一个函数，接收一个参数，返回一个对象
  //  如果不是一个对象,它会转化成一个对象
  //  ref 返回的对象中有一个value属性，这个value属性就是我们的数据
  //  ref 如果是元素渲染, 会自动解包 直接使用,不需要.value

  //  用户token登录凭证
  const token = ref('')
  //  setToken 用于设置token
  const setToken = (newToken) => {
    token.value = newToken
  }
  //  getToken 用于获取token
  const getToken = () => {
    return token.value
  }
  //  removeToken 用于删除token
  const removeToken = () => {
    token.value = ''
  }
  //  用户信息
  const user = ref({})
  //  获取用户信息
  const getuser = async () =>{
    const res = await userGetInfoService()
    user.value = res.data.data
    console.log(res.data.data)
  }
  //  清除用户信息
  const setUser = (obj) =>{
    user.value = obj
  }
  //  所有使用的数据都需要return 返回才能使用
  return {
    token,
    setToken,
    getToken,
    removeToken,
    user,
    getuser,
    setUser
  }
}, {
  //  persist持久化
  persist: true
})