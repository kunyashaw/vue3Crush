import { beforeEach, describe, expect, it } from 'vitest'
import router from '../router'

describe('router auth guards', () => {
  beforeEach(async () => {
    localStorage.clear()
    await router.replace('/')
  })

  it('未登录访问受保护页面时，应当被重定向到登录页', async () => {
    await router.replace('/dashboard')

    expect(router.currentRoute.value.path).toBe('/login')
    expect(router.currentRoute.value.query.redirect).toBe('/dashboard')
  })

  it('已登录用户访问登录页时，应当被重定向到 dashboard', async () => {
    localStorage.setItem('token', 'guard-token')

    await router.replace('/login')

    expect(router.currentRoute.value.fullPath).toBe('/dashboard')
  })
})
