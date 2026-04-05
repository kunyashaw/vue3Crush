<template>
  <div class="user-login-page d-flex align-center justify-center">
    <!-- Vuetify 卡片组件：制作一个漂亮的纯白浮雕背景框 -->
    <v-card class="pa-8 elevation-8" width="450" rounded="xl">
      <div class="text-center mb-8">
        <v-icon icon="mdi-shield-lock" color="primary" size="64" class="mb-4"></v-icon>
        <h2 class="text-h4 font-weight-bold text-grey-darken-3">系统身份认证</h2>
        <p class="text-body-2 text-grey mt-2">欢迎回来，请输入您的管理员账户以继续</p>
      </div>

      <!-- 表单区域：绑定了 handleLogin 控制逻辑 -->
      <v-form @submit.prevent="handleLogin">
        <!-- 用户名输入框：双向绑定到 username 变量 -->
        <v-text-field
          v-model="username"
          label="用户名"
          prepend-inner-icon="mdi-account"
          variant="outlined"
          color="primary"
          required
        ></v-text-field>

        <!-- 密码输入框：双向绑定到 password 变量 -->
        <v-text-field
          v-model="password"
          label="安全密码"
          prepend-inner-icon="mdi-lock"
          type="password"
          variant="outlined"
          color="primary"
          class="mt-2"
          required
        ></v-text-field>

        <!-- 登录按钮：loading 状态由异步函数控制 -->
        <v-btn
          type="submit"
          color="primary"
          block
          size="x-large"
          class="mt-6 text-h6 font-weight-bold text-none"
          :loading="isLoggingIn"
          elevation="4"
          rounded="lg"
        >
          登 录
        </v-btn>
      </v-form>
    </v-card>
  </div>
</template>

<script setup lang="ts">
/**
 * 登录页面核心逻辑
 * 涉及技术：Vue 3 响应式 ref、Pinia 全局状态存储、Vue Router 编程式跳转
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/useAuthStore'

// 1. 初始化路由：router 用于执行指令式的跳转（如登录成功后跳到首页）
const router = useRouter()

// 2. 初始化全局认证 Store：用于在登录成功后，持久化存储用户身份
const authStore = useAuthStore()

// 3. 定义模版中使用的响应式变量
const username = ref('admin') // 初始值默认填好 admin 方便测试
const password = ref('123456') // 初始值默认填好密码
const isLoggingIn = ref(false) // 控制按钮的加载动画状态

/**
 * 处理登录逻辑：模拟真实的后端接口调用
 */
async function handleLogin() {
  // 基础校验：如果没有输入则直接返回
  if (!username.value || !password.value) return

  // 1. 开启加载动画
  isLoggingIn.value = true
  
  // 2. 模拟网络延迟（后端接口调用通常需要 0.5s - 2s）
  setTimeout(() => {
    // 3. 调用 Pinia Action：将登录凭证(Token)和用户信息存入全局内存
    // 这里的 id, name, age 是模拟从后端返回的数据
    authStore.login('super-secret-token-10086', {
      id: 'U-001',
      name: username.value,
      age: 26
    })
    
    // 4. 关闭加载动画
    isLoggingIn.value = false
    
    // 5. 核心：编程式路由跳转
    // 将用户重定向到 Dashboard 页面，这样用户就不能通过物理返回键回到登录页了
    router.replace('/dashboard')
  }, 1200)
}
</script>

<style scoped>
.user-login-page {
  height: 100vh;
  /* 使用一段垂直镜面的渐变色作为背景，提升视觉档次 */
  background: linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%);
}
</style>
