import { describe, it, expect, beforeEach, vi } from 'vitest'
import { usePermission } from '@/composables/usePermission'
import { setActivePinia, createPinia } from 'pinia'

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn()
}

Object.defineProperty(global, 'localStorage', {
  value: localStorageMock
})

describe('usePermission 组合式函数测试', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.clearAllMocks()
    localStorageMock.getItem.mockReturnValue(null)
  })

  describe('hasPermission', () => {
    it('没有权限时应该返回 false', () => {
      const { hasPermission } = usePermission()
      expect(hasPermission('user:add')).toBe(false)
    })

    it('应该是一个函数', () => {
      const { hasPermission } = usePermission()
      expect(typeof hasPermission).toBe('function')
    })
  })

  describe('hasRole', () => {
    it('没有角色时应该返回 false', () => {
      const { hasRole } = usePermission()
      expect(hasRole('admin')).toBe(false)
    })
  })

  describe('isAdmin', () => {
    it('非管理员时应该返回 false', () => {
      const { isAdmin } = usePermission()
      expect(isAdmin.value).toBe(false)
    })
  })

  describe('isLoggedIn', () => {
    it('未登录时应该返回 false', () => {
      const { isLoggedIn } = usePermission()
      expect(isLoggedIn.value).toBe(false)
    })
  })
})
