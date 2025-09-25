<script setup>
import { User, Lock } from '@element-plus/icons-vue'
import { ref, watch } from 'vue'
import { userRegisterService, userLoginService } from '@/api/user'
import { useUserStore } from '@/stores'
import { useRouter } from 'vue-router'

let isRegister = ref(true)                                            //  是否注册
const form = ref()                                                    //  from表单
const formModel = ref({ username: '', password: '', repassword: '' }) //  用户信息

//  注册
const register = async () => {
  //  先进性校验
  await form.value.validate()
  await userRegisterService(formModel.value)  // ref => .value
  ElMessage.success('注册成功')
  isRegister = false
}
//  登录
const userStore = useUserStore()
const router = useRouter()
const login = async () => {
  await form.value.validate()
  const res = await userLoginService(formModel.value)
  userStore.setToken(res.data.token)
  ElMessage.success('登录成功')
  router.push('/')
}

//  整个表单的规则
const rules = {
  //  required: true 代表必填项
  //  message: '请输入用户名' 代表提示信息
  //  trigger: 'blur' 代表触发事件  blur 代表失去焦点时触发

  //  非空校验 : required: true 代表必填项
  //  长度校验 : min: 5, max: 10 代表长度在5-10个字符之间
  //  正则校验 : pattern: /^[a-zA-Z0-9]{5,10}$/ 代表只能是字母和数字
  //  自定义校验 : validator: (rule, value, callback) => { ... } 代表自定义校验函数
  //      -> rule 代表规则对象
  //      -> value 代表输入的值
  //      -> callback 代表回调函数,需要调用callback()来表示校验通过
  //  
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 5, max: 10, message: '用户名长度在5-10个字符之间', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9]{5,10}$/, message: '用户名只能是字母和数字', trigger: 'blur' },
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 5, max: 10, message: '密码长度在5-10个字符之间', trigger: 'blur' },
    { pattern: /^[A-Za-z0-9!@\.*_\-]{6,20}$/, message: '密码只能是字母,数字以及!@.*_-', trigger: 'blur' },
  ],
  repassword: [
    { required: true, message: '请再次输入密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== formModel.value.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      }, trigger: 'blur'
    }
  ]
}

//  切换表单内容清空
watch(isRegister, () => {
  formModel.value = { username: '', password: '', repassword: '' }
})
</script>

<template>
  <!--
    el-row代表一行,一行分为24份
    (1) :span ="12" 代表在一行中 ,占 12 份(50%)的宽度
    (2) :offset ="3" 代表在一行中 ,占 3 份(12.5%)的宽度,并且在左侧留出3份的空白
    (3) :span ="6" 代表在一行中 ,占 6 份(25%)的宽度
    (4) :offset ="3" 代表在一行中 ,占 3 份(12.5%)的宽度,并且在左侧留出3份的空白
    (5) :span ="12" 代表在一行中 ,占 12 份(50%)的宽度

    el-form 代表表单
    (1) ref="form" 代表表单的引用,可以通过this.$refs.form来访问表单
    (2) size="large" 代表表单的大小
    (3) autocomplete="off" 代表表单的自动完成关闭
    (6) :prefix-icon="User" 代表输入框前面的图标
    (7) placeholder="请输入用户名" 代表输入框的提示信息
    (9) class="button" 代表按钮的样式
    (10) type="primary" 代表按钮的类型为主要按钮
    (11) auto-insert-space 代表自动插入空格
    (12) @click="isRegister = false" 代表点击事件,将isRegister设置为false
    2.校验相关-
      (1) el-form => :model = "ruleForm" 绑定整个form对象 {xxx,xxx,xxx}
      (2) el-form => :rules = "rules" 绑定整个rules对象 {xxx,xxx,xxx}
      (3) 表单元素 => v-model = "ruleForm.xxx" 绑定form的子属性
      (4) el-form-item => prop配置生效的是哪个校验规则(和rules字段要匹配)                                                                                                                                                                                                                                                                                                      
  -->
  <el-row class="login-page">
    <el-col :span="12" class="bg"></el-col>
    <el-col :span="6" :offset="3" class="form">
      <!-- 注册相关表单 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocomplete="off" v-if="isRegister">

        <el-form-item>
          <h1>注册</h1>
        </el-form-item>

        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名">
          </el-input>
        </el-form-item>

        <el-form-item prop="password">
          <el-input v-model="formModel.password" :prefix-icon="Lock" type="password" placeholder="请输入密码">
          </el-input>
        </el-form-item>

        <el-form-item prop="repassword">
          <el-input v-model="formModel.repassword" :prefix-icon="Lock" type="password" placeholder="请再次输入密码">
          </el-input>
        </el-form-item>

        <el-form-item>
          <el-button class="button" type="primary" auto-insert-space @click="register">
            注册
          </el-button>

        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = false">
            ← 返回
          </el-link>
        </el-form-item>
      </el-form>

      <!-- 登录相关表单 -->
      <el-form :model="formModel" :rules="rules" ref="form" size="large" autocomplete="off" v-else>
        <el-form-item>
          <h1>登录</h1>
        </el-form-item>
        <el-form-item prop="username">
          <el-input v-model="formModel.username" :prefix-icon="User" placeholder="请输入用户名"></el-input>
        </el-form-item>
        <el-form-item prop="password">
          <el-input v-model="formModel.password" name="password" :prefix-icon="Lock" type="password"
            placeholder="请输入密码"></el-input>
        </el-form-item>
        <el-form-item class="flex">
          <div class="flex">
            <el-checkbox>记住我</el-checkbox>
            <el-link type="primary" :underline="false">忘记密码？</el-link>
          </div>
        </el-form-item>
        <el-form-item>
          <el-button @click="login" class="button" type="primary" auto-insert-space>登录</el-button>
        </el-form-item>
        <el-form-item class="flex">
          <el-link type="info" :underline="false" @click="isRegister = true">
            注册 →
          </el-link>
        </el-form-item>
      </el-form>
    </el-col>
  </el-row>
</template>

<style lang="scss" scoped>
.login-page {
  height: 100vh;
  background-color: #fff;

  .bg {
    background: url('@/assets/logo2.png') no-repeat 60% center / 240px auto,
      url('@/assets/login_bg.jpg') no-repeat center / cover;
    border-radius: 0 20px 20px 0;
  }

  .form {
    display: flex;
    flex-direction: column;
    justify-content: center;
    user-select: none;

    .title {
      margin: 0 auto;
    }

    .button {
      width: 100%;
    }

    .flex {
      width: 100%;
      display: flex;
      justify-content: space-between;
    }
  }
}
</style>