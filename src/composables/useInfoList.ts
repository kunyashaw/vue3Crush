import { ref, computed } from 'vue'

/**
 * 业务数据 Composable (Hook)
 * 作用：将与后端交互、复杂的计算逻辑从 .vue 文件中剥离。
 * 这样做的优点：组件文件只有 UI，逻辑在这个 .ts 里，方便维护和单元测试。
 */
export function useInfoList() {
  // 1. 定义私有的响应式状态
  const performanceList = ref([
    { id: '1', projectName: '年度企业签约', quarter: 'Q1', revenue: 345800.5, growth: 12.5, trend: 'up', title: '季度总签约额', value: '345,800', unit: '元', trendRate: '+12.5%' },
    { id: '2', projectName: '云产品续约率', quarter: 'Q2', revenue: 128400.0, growth: -2.3, trend: 'down', title: '客户留存率', value: '98.2', unit: '%', trendRate: '-2.3%' },
    { id: '3', projectName: '研发成本投入', quarter: 'Q1', revenue: 67200.0, growth: 5.8, trend: 'up', title: '新增潜客数', value: '2,450', unit: '人', trendRate: '+5.8%' },
    { id: '4', projectName: '大客户增购', quarter: 'Q3', revenue: 254100.2, growth: 0.0, trend: 'none', title: '在线用户波动', value: '1,280', unit: '人/时', trendRate: '持平' },
  ])

  // 2. 加载状态：控制按钮的 loading 动画
  const isLoading = ref(false)

  // 3. 计算属性 (Computed)：基于数据实时演算出结果，且带缓存性能
  // 汇总所有项目的营收总额
  const totalRevenue = computed(() => {
    return performanceList.value.reduce((acc, cur) => acc + cur.revenue, 0)
  })

  // 4. 业务方法 (Actions)：异步拉取数据
  /**
   * 模拟从后端 API 获取最新业绩数据
   */
  async function fetchLatestPerformance() {
    isLoading.value = true
    
    // 模拟 1.5 秒的网络请求延迟
    return new Promise((resolve) => {
      setTimeout(() => {
        // 随机更新一点数据用于演示
        const firstItem = performanceList.value[0]
        if (firstItem) {
          firstItem.revenue += Math.random() * 1000
        }
        isLoading.value = false
        resolve(true)
      }, 1500)
    })
  }

  // 5. 将方法和数据暴露出去，供 .vue 组件调用
  return {
    performanceList,
    isLoading,
    totalRevenue,
    fetchLatestPerformance
  }
}
