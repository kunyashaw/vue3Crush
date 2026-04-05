<template>
  <div class="splash-page">
    <v-container class="fill-height d-flex flex-column justify-center align-center">
      <v-progress-circular indeterminate color="primary" size="64" width="6"></v-progress-circular>
      <h2 class="mt-6 text-h4 font-weight-bold text-primary">Company Dashboard</h2>
      <p class="text-subtitle-1 text-grey mt-2">正在初始化系统资源...</p>
    </v-container>
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'

defineOptions({
  name: 'SplashView'
})

const router = useRouter()

onMounted(() => {
  // 模拟2秒的开场白停留，之后直接被路由推倒登录页！
  setTimeout(() => {
    router.replace('/login')
  }, 2000)
})
</script>

<style scoped>
.splash-page {
  height: 100vh;
  background-color: #f5f7fa;
}
</style>
