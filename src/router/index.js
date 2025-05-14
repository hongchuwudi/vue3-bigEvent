import { useUserStore } from '@/stores'
import { createRouter, createWebHistory } from 'vue-router'
// import { createWebHashHistory } from 'vue-router'    用于创建hash模式的路由
// import { createWebHistory } from 'vue-router'        用于创建history模式的路由

const router = createRouter({
  // history: createWebHashHistory(import.meta.env.BASE_URL),
  // vite 中的环境变量  import.meta.env.BASE_URL 用于获取项目的根路径
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/login', component: () => import('@/views/login/loginPage.vue') }, //  登录页面
    {
      path: '/',
      component: () => import('@/views/layout/layoutContainer.vue'),
      redirect: '/article/manage', //  重定向到文章列表
      children: [
        {
          path: '/article/manage',
          component: () => import('@/views/article/articleManage.vue')
        }, //  文章列表
        {
          path: '/article/channel',
          component: () => import('@/views/article/articleChannel.vue')
        }, //  文章修改
        {
          path: '/user/profile',
          component: () => import('@/views/user/userProfile.vue')
        },//  用户信息
        {
          path: '/user/avatar',
          component: () => import('@/views/user/userAvatar.vue')
        },//  用户头像
        {
          path: '/user/password',
          component: () => import('@/views/user/userPassword.vue')
        },//  用户密码
      ]
    }, //  首页
  ],
})

//  登录访问拦截 => 默认是直接放行 
//  根据返回值进行判断是否放行,还是拦截
//  返回值:
//  1. undefined/true  放行
//  2. false 拦回from的地址页面
//  3.具体路径 或者 路径对象 拦截到对应的地址
//  login { name:'login' }

router.beforeEach((to) => {
  //  如果是没有token 且访问的是非登录页面 拦截到登录 其他情况正常放行
  const userStore = useUserStore()
  if (!userStore.token && to.path !== '/login') return '/login'
})
export default router
