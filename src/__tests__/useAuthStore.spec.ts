import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useAuthStore } from '../stores/useAuthStore'

describe('useAuthStore Store', () => {
  beforeEach(() => {
    localStorage.clear()
    setActivePinia(createPinia())
  })

  it('应当具有正确的初始状态 (未登录)', () => {
    const authStore = useAuthStore()
    
    expect(authStore.token).toBe(null)
    expect(authStore.userInfo.id).toBe('')
    expect(authStore.isLoggedIn).toBe(false)
  })

  it('login action: 应当能正确更新 Token 和用户信息', () => {
    const authStore = useAuthStore()
    const testUser = { id: 'U123', name: '王小明', age: 18 }
    const testToken = 'abc-123-token'

    authStore.login(testToken, testUser)

    expect(authStore.token).toBe(testToken)
    expect(authStore.userInfo.name).toBe('王小明')
    expect(authStore.isLoggedIn).toBe(true)
    expect(localStorage.getItem('token')).toBe(testToken)
  })

  it('logout action: 应当能彻底清除登录状态', () => {
    const authStore = useAuthStore()
    
    authStore.login('tok', { id: '1', name: 'A', age: 1 })
    expect(authStore.isLoggedIn).toBe(true)

    authStore.logout()

    expect(authStore.token).toBe(null)
    expect(authStore.userInfo.id).toBe('')
    expect(authStore.isLoggedIn).toBe(false)
    expect(localStorage.getItem('token')).toBe(null)
  })
})
