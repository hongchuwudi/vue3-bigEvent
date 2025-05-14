<script setup>
//  vue3 compisition api 中
//  1.获取路由对象 route useRoute
//  route是一个只读的对象，包含了当前路由的信息
//  2.获取路由对象 router useRouter
//  router是一个可读写的对象，包含了路由的方法
//  两者的区别是route是只读的，router是可读写的
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/modules/user'
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()
</script>

<template>
  <el-config-provider :locale="zhCn">
    <RouterView />
  </el-config-provider>

</template>

<style scoped></style>
