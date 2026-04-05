import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

/**
 * 身份认证 Store (Auth Store)
 * 作用：管理全站通用的登录状态、Token 以及用户信息。
 * 由于它是“全局”的，任何页面（如 Login、Dashboard）都可以随时读取或修改它。
 */
export const useAuthStore = defineStore('auth', () => {
  // 1. State (状态库)：底层就是响应式的 ref()
  // 存储 Token 凭证（如果为 null 则说明未登录）
  const token = ref<string | null>(localStorage.getItem('token') || null)
  
  // 存储简单的用户信息
  const userInfo = ref({
    id: '',
    name: '',
    age: 0
  })

  // 2. Getters (派生状态)：底层就是响应式的 computed()
  // 通过简单逻辑判断用户是否已登录，外部组件只需读取 isLoggedIn 即可
  const isLoggedIn = computed(() => !!token.value)

  // 3. Actions (业务方法)：普通函数，用于修改状态
  /**
   * 登录成功后的处理
   * @param newToken 后端返回的票据
   * @param userData 用户详细信息
   */
  function login(newToken: string, userData: { id: string; name: string; age: number }) {
    token.value = newToken
    userInfo.value = userData
    // 💡 提示：这里通常会将 token 存入 localStorage 以实现刷新不丢失登录态
    localStorage.setItem('token', newToken)
  }

  /**
   * 退出登录的处理
   */
  function logout() {
    token.value = null
    userInfo.value = { id: '', name: '', age: 0 }
    localStorage.removeItem('token')
  }

  // 🧪 导出内容：必须被 return，外部组件才能使用
  return { token, userInfo, isLoggedIn, login, logout }
})
