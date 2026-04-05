import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { mount } from '@vue/test-utils'
import UserLogin from '../views/UserLogin/index.vue'
import { createTestingPinia } from '@pinia/testing'
import { useAuthStore } from '../stores/useAuthStore'

const mockReplace = vi.fn()

vi.mock('vue-router', () => ({
  useRouter: () => ({
    replace: mockReplace
  })
}))

function mountUserLogin() {
  return mount(UserLogin, {
    global: {
      plugins: [createTestingPinia({ createSpy: vi.fn, stubActions: false })],
      stubs: {
        'v-card': { template: '<div><slot /></div>' },
        'v-icon': { template: '<i />' },
        'v-form': { template: '<form @submit.prevent="$emit(\'submit\', $event)"><slot /></form>' },
        'v-text-field': { template: '<input />' },
        'v-btn': { template: '<button type="submit"><slot /></button>' }
      }
    }
  })
}

describe('UserLogin.vue Component', () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
  })

  it('应当渲染登录表单和标题', () => {
    const wrapper = mountUserLogin()

    expect(wrapper.text()).toContain('系统身份认证')
    expect(wrapper.text()).toContain('欢迎回来，请输入您的管理员账户以继续')
  })

  it('点击登录按钮应当调用 Store 的 login 方法并跳转', async () => {
    const wrapper = mountUserLogin()
    const authStore = useAuthStore()

    await wrapper.find('form').trigger('submit')
    await vi.runAllTimersAsync()

    expect(authStore.login).toHaveBeenCalled()
    expect(authStore.login).toHaveBeenCalledWith('super-secret-token-10086', {
      id: 'U-001',
      name: 'admin',
      age: 26
    })
    expect(mockReplace).toHaveBeenCalledWith('/dashboard')
  })
})
