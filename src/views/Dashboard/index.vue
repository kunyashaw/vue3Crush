<template>
  <div class="dashboard-page bg-grey-lighten-4">
    <!-- 1. 顶部导航栏 (Global Header) -->
    <v-app-bar color="primary" elevation="2">
      <v-app-bar-title class="font-weight-bold text-h5">
        <v-icon icon="mdi-chart-line-variant" class="mr-2 pb-1"></v-icon>
        企业数据看板
      </v-app-bar-title>
      <v-spacer></v-spacer>
      
      <!-- 展示当前登录用户信息 -->
      <div v-if="isLoggedIn" class="d-flex align-center mr-4">
        <v-avatar color="indigo-lighten-1" size="40" class="mr-3 elevation-2">
          <span class="text-white text-h6 font-weight-bold">{{ userInfo.name.charAt(0).toUpperCase() }}</span>
        </v-avatar>
        <span class="text-body-1 font-weight-medium mr-6 text-white">您好，{{ userInfo.name }}</span>
        
        <!-- 退出登录按钮：编程式路由跳转演示 -->
        <v-btn variant="outlined" color="white" rounded="pill" @click="handleLogout">
          <v-icon icon="mdi-logout" start></v-icon> 退出登录
        </v-btn>
      </div>
    </v-app-bar>

    <v-main>
      <!-- 2. 选项卡切换 (Tabs Control) -->
      <v-tabs v-model="activeTab" bg-color="white" color="primary" class="elevation-1">
        <v-tab value="dashboard">
          <v-icon start icon="mdi-view-dashboard" />业务大盘
        </v-tab>
        <v-tab value="teleport">
          <v-icon start icon="mdi-rocket-launch" />Teleport 演示
        </v-tab>
      </v-tabs>

      <!-- 3. 内容展示区 (Main Content) -->
      <v-window v-model="activeTab">
        
        <!-- 页面一：业务大盘 (演示响应式数据绑定与 Composable 抽离) -->
        <v-window-item value="dashboard">
          <v-container class="pa-8">
            <div class="d-flex align-center justify-space-between mb-8">
              <div>
                <h1 class="text-h3 font-weight-black text-grey-darken-4 mb-2">公司业务概览</h1>
                <p class="text-subtitle-1 text-grey">实时追踪今日的所有核心考核指标动态</p>
              </div>
              <!-- 按钮点击触发：异步逻辑封装在 Composable 中 -->
              <v-btn 
                color="primary" variant="flat" size="large"
                prepend-icon="mdi-refresh" :loading="isLoading"
                @click="fetchLatestPerformance" rounded="xl" class="elevation-2 px-6"
              >
                刷新数据
              </v-btn>
            </div>

            <!-- 数据卡片网格 -->
            <v-row>
              <v-col v-for="item in performanceList" :key="item.id" cols="12" sm="6" md="3">
                <v-card class="elevation-2 rounded-xl pa-5 h-100 d-flex flex-column hover-card">
                  <div class="text-subtitle-1 text-grey-darken-1 mb-3 d-flex align-center">
                    {{ item.title }}
                    <v-spacer></v-spacer>
                    <v-icon icon="mdi-information-outline" color="grey-lighten-1" size="small"></v-icon>
                  </div>
                  <div class="text-h3 font-weight-black text-primary mb-auto">
                    {{ item.value }} <span class="text-subtitle-1 text-grey-darken-1">{{ item.unit }}</span>
                  </div>
                  <!-- 计算属性演示：根据趋势动态绑定颜色 -->
                  <div class="d-flex align-center mt-5 pt-3 border-t">
                    <v-chip 
                      :color="item.trend === 'up' ? 'success' : item.trend === 'down' ? 'error' : 'grey'"
                      size="small" class="font-weight-bold mr-2" variant="flat"
                    >
                      <v-icon :icon="item.trend === 'up' ? 'mdi-trending-up' : item.trend === 'down' ? 'mdi-trending-down' : 'mdi-minus'" start size="small"></v-icon>
                      {{ item.trendRate }}
                    </v-chip>
                    <span class="text-caption text-grey">环比昨日</span>
                  </div>
                </v-card>
              </v-col>
            </v-row>

            <!-- 底部看板汇总 -->
            <v-row class="mt-8">
              <v-col cols="12">
                <v-card class="pa-8 rounded-xl bg-indigo-darken-2 elevation-6">
                  <div class="d-flex align-center">
                    <v-icon icon="mdi-robot-outline" size="48" color="yellow-accent-2" class="mr-6"></v-icon>
                    <div>
                      <h3 class="text-h4 font-weight-bold mb-3 text-white">AI 智能辅助洞察</h3>
                      <p class="text-h6 font-weight-regular text-indigo-lighten-4 mb-0" style="line-height: 1.6;">
                        监测到今日总营收已达到 <strong class="text-yellow-accent-2 text-h5 px-1">{{ totalRevenue.toLocaleString() }} 元</strong>。
                        数据表现强劲，系统预计明日可能会出现客诉服务峰值，请提前做好准备。
                      </p>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </v-container>
        </v-window-item>

        <!-- 页面二：Teleport 实战演示 (演示跨 DOM 挂载逻辑) -->
        <v-window-item value="teleport">
          <v-container class="pa-8">
            <h2 class="text-h4 font-weight-bold mb-6">传送门 (Teleport) 边缘场景演示</h2>
            <TeleportDemo />
          </v-container>
        </v-window-item>

      </v-window>
    </v-main>
  </div>
</template>

<script setup lang="ts">
/**
 * Vue 3 仪表盘页面核心逻辑
 * 集成了：响应式变量、Pinia Store、Composable、生命周期钩子、路由跳转
 */
import { ref, onBeforeMount, onMounted, onBeforeUpdate, onUpdated, onBeforeUnmount, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/stores/useAuthStore'
import { useInfoList } from '@/composables/useInfoList'
import TeleportDemo from '@/components/TeleportDemo.vue'

// 1. 初始化路由工具：用于页面跳转
const router = useRouter()

// 2. 初始化全局认证 Store：包含 Token 和用户信息
const authStore = useAuthStore()

// ⚠️ 重要：解构解构 Store 数据时必须包裹 storeToRefs，否则数据变动时页面不会自动刷新（响应式丢失）
const { userInfo, isLoggedIn } = storeToRefs(authStore)

// 3. 引入业务逻辑 Composable：将沉重的业务代码(数据拉取、算法)从 UI 文件中剥离
const { performanceList, isLoading, totalRevenue, fetchLatestPerformance } = useInfoList()

// 4. 定义本地响应式变量
const activeTab = ref('dashboard')

// ══════════════════════════════════════════════════════════════
//  Vue 3 生命周期钩子演示 — 它们是组件在执行不同阶段的“报警器”
// ══════════════════════════════════════════════════════════════

onBeforeMount(() => {
  // 🔧 挂载前：组件加载的第一个环节
  console.log('%c[Lifecycle] 1. onBeforeMount: 数据就绪，DOM 还未挂载', 'color: orange')
})

onMounted(async () => {
  // ✅ 挂载完成：最常用的钩子，此处可以安全地操作 DOM
  console.log('%c[Lifecycle] 2. onMounted: DOM 已就绪！执行任务...', 'color: green')
  
  // 拦截校验：如果未登录，利用编程式导航 router.replace 踢回登录页
  if (!isLoggedIn.value) {
    console.warn('检测到未登录，正在拦截并重定向到登录页')
    router.replace('/login')
    return
  }

  // 页面加载完成后，自动拉取一次最新业务数据
  await fetchLatestPerformance()
})

onBeforeUnmount(() => {
  // 🧹 卸载前：最后的清理时机
  console.log('%c[Lifecycle] 5. onBeforeUnmount: 即将离开页面，正在清理定时器和连接...', 'color: red')
})

onUnmounted(() => {
  // 💀 卸载完成：组件彻底消失
  console.log('%c[Lifecycle] 6. onUnmounted: 销毁完成', 'color: grey')
})

// ══════════════════════════════════════════════════════════════

/**
 * 退出登录处理函数
 */
function handleLogout() {
  // 1. 调用 Pinia Action 清除 Token
  authStore.logout()
  
  // 2. 路由跳转：replace 的作用是跳转后“替换”当前历史记录，防止用户按返回键又回到 Dashboard
  router.replace('/login')
}
</script>

<style scoped>
.dashboard-page { min-height: 100vh; }
.border-t { border-top: 1px solid rgba(0,0,0,0.06); }

/* 卡片悬浮动画特效 */
.hover-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
}
.hover-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 14px 28px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.08) !important;
}
</style>
