import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { usePermission } from '@/composables/usePermission'
import { useUserStore } from '@/stores/modules/user'

describe('usePermission 组合式函数测试', () => {
  let userStore: ReturnType<typeof useUserStore>
  let permission: ReturnType<typeof usePermission>

  beforeEach(() => {
    // 创建新的 Pinia 实例
    setActivePinia(createPinia())
    // 获取用户 store
    userStore = useUserStore()
    // 获取权限组合式函数
    permission = usePermission()
  })

  describe('hasPermission 方法', () => {
    it('当用户没有权限时应该返回 false', () => {
      userStore.permissions = []
      expect(permission.hasPermission('user:list')).toBe(false)
      expect(permission.hasPermission(['user:list', 'user:add'])).toBe(false)
    })

    it('当用户有权限时应该返回 true', () => {
      userStore.permissions = ['user:list', 'user:add']
      expect(permission.hasPermission('user:list')).toBe(true)
    })

    it('当用户有任意一个权限时应该返回 true', () => {
      userStore.permissions = ['user:list']
      expect(permission.hasPermission(['user:list', 'user:add'])).toBe(true)
    })

    it('当用户没有任何一个权限时应该返回 false', () => {
      userStore.permissions = ['user:list']
      expect(permission.hasPermission(['user:add', 'user:edit'])).toBe(false)
    })
  })

  describe('hasEveryPermission 方法', () => {
    it('当用户没有权限时应该返回 false', () => {
      userStore.permissions = []
      expect(permission.hasEveryPermission(['user:list', 'user:add'])).toBe(false)
    })

    it('当用户拥有所有权限时应该返回 true', () => {
      userStore.permissions = ['user:list', 'user:add', 'user:edit']
      expect(permission.hasEveryPermission(['user:list', 'user:add'])).toBe(true)
    })

    it('当用户缺少部分权限时应该返回 false', () => {
      userStore.permissions = ['user:list']
      expect(permission.hasEveryPermission(['user:list', 'user:add'])).toBe(false)
    })
  })

  describe('hasSomePermission 方法', () => {
    it('当用户没有权限时应该返回 false', () => {
      userStore.permissions = []
      expect(permission.hasSomePermission(['user:list', 'user:add'])).toBe(false)
    })

    it('当用户有任意一个权限时应该返回 true', () => {
      userStore.permissions = ['user:list']
      expect(permission.hasSomePermission(['user:list', 'user:add'])).toBe(true)
    })

    it('当用户没有任何一个权限时应该返回 false', () => {
      userStore.permissions = ['user:list']
      expect(permission.hasSomePermission(['user:add', 'user:edit'])).toBe(false)
    })
  })

  describe('hasRole 方法', () => {
    it('当用户没有角色时应该返回 false', () => {
      userStore.roles = []
      expect(permission.hasRole('admin')).toBe(false)
      expect(permission.hasRole(['admin', 'user'])).toBe(false)
    })

    it('当用户有指定角色时应该返回 true', () => {
      userStore.roles = ['admin', 'user']
      expect(permission.hasRole('admin')).toBe(true)
    })

    it('当用户有任意一个角色时应该返回 true', () => {
      userStore.roles = ['user']
      expect(permission.hasRole(['admin', 'user'])).toBe(true)
    })

    it('当用户没有任何一个角色时应该返回 false', () => {
      userStore.roles = ['user']
      expect(permission.hasRole(['admin', 'superadmin'])).toBe(false)
    })
  })

  describe('isAdmin 计算属性', () => {
    it('当用户不是管理员时应该返回 false', () => {
      userStore.roles = ['user']
      expect(permission.isAdmin.value).toBe(false)
    })

    it('当用户是管理员时应该返回 true', () => {
      userStore.roles = ['admin']
      expect(permission.isAdmin.value).toBe(true)
    })
  })

  describe('isLoggedIn 计算属性', () => {
    it('当用户未登录时应该返回 false', () => {
      userStore.token = ''
      expect(permission.isLoggedIn.value).toBe(false)
    })

    it('当用户已登录时应该返回 true', () => {
      userStore.token = 'mock-token'
      expect(permission.isLoggedIn.value).toBe(true)
    })
  })
})
