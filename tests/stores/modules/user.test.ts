import { describe, it, expect, vi, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useUserStore } from '@/stores/modules/user'
import { userApi } from '@/api/system/user'
import { getToken, setToken, removeToken } from '@/utils/auth'

// Mock API 和工具方法
vi.mock('@/api/system/user', () => ({
  userApi: {
    login: vi.fn(),
    register: vi.fn(),
    getUserInfo: vi.fn(),
    update: vi.fn(),
    changePassword: vi.fn(),
    refreshToken: vi.fn(),
    logout: vi.fn()
  }
}))

vi.mock('@/utils/auth', () => ({
  getToken: vi.fn(),
  setToken: vi.fn(),
  removeToken: vi.fn()
}))

describe('User Store 测试', () => {
  let userStore: ReturnType<typeof useUserStore>

  beforeEach(() => {
    // 重置所有 mock
    vi.clearAllMocks()
    // 创建新的 Pinia 实例
    setActivePinia(createPinia())
    // 获取用户 store
    userStore = useUserStore()
  })

  describe('状态初始化', () => {
    it('应该正确初始化状态', () => {
      expect(userStore.token).toBe('')
      expect(userStore.userInfo).toBeNull()
      expect(userStore.permissions).toEqual([])
      expect(userStore.roles).toEqual([])
      expect(userStore.getPermissions).toEqual([])
      expect(userStore.getRoles).toEqual([])
      expect(userStore.isLoggedIn).toBe(false)
    })
  })

  describe('setTokenAction 方法', () => {
    it('应该正确设置令牌', () => {
      const tokenData = {
        token: 'mock-token',
        refreshToken: 'mock-refresh-token'
      }

      userStore.setTokenAction(tokenData)

      expect(userStore.token).toBe(tokenData.token)
      expect(setToken).toHaveBeenCalledWith(tokenData)
    })
  })

  describe('fetchUserInfo 方法', () => {
    it('应该正确获取用户信息', async () => {
      const mockUserInfo = {
        userId: 1,
        username: 'admin',
        nickname: '管理员',
        email: 'admin@example.com',
        phone: '13800138000',
        avatar: '',
        roles: ['admin'],
        permissions: ['user:list', 'user:add'],
        createTime: '2024-01-01 00:00:00',
        lastLoginTime: '2024-01-01 00:00:00'
      }
      const mockResponse = {
        code: 200,
        data: mockUserInfo,
        message: '获取成功'
      }

      ;(userApi.getUserInfo as vi.MockedFunction<typeof userApi.getUserInfo>).mockResolvedValue(mockResponse)

      const result = await userStore.fetchUserInfo()

      expect(userApi.getUserInfo).toHaveBeenCalled()
      expect(userStore.userInfo).toEqual(mockUserInfo)
      expect(userStore.permissions).toEqual(mockUserInfo.permissions)
      expect(userStore.roles).toEqual(mockUserInfo.roles)
      expect(result).toEqual({
        userInfo: mockUserInfo,
        permissions: mockUserInfo.permissions,
        roles: mockUserInfo.roles
      })
    })

    it('应该处理获取用户信息失败的情况', async () => {
      const mockError = new Error('获取用户信息失败')

      ;(userApi.getUserInfo as vi.MockedFunction<typeof userApi.getUserInfo>).mockRejectedValue(mockError)

      await expect(userStore.fetchUserInfo()).rejects.toThrow('获取用户信息失败')
    })
  })

  describe('refreshAccessToken 方法', () => {
    it('应该正确刷新访问令牌', async () => {
      const mockRefreshToken = 'mock-refresh-token'
      const mockResponse = {
        code: 200,
        data: {
          token: 'new-mock-token',
          refreshToken: 'new-mock-refresh-token'
        },
        message: '令牌刷新成功'
      }

      ;(userApi.refreshToken as vi.MockedFunction<typeof userApi.refreshToken>).mockResolvedValue(mockResponse)

      const result = await userStore.refreshAccessToken(mockRefreshToken)

      expect(userApi.refreshToken).toHaveBeenCalledWith({ refreshToken: mockRefreshToken })
      expect(userStore.token).toBe(mockResponse.data.token)
      expect(setToken).toHaveBeenCalledWith(mockResponse.data)
      expect(result).toBe(mockResponse.data.token)
    })

    it('应该处理刷新令牌失败的情况', async () => {
      const mockRefreshToken = 'mock-refresh-token'
      const mockError = new Error('刷新令牌失败')

      ;(userApi.refreshToken as vi.MockedFunction<typeof userApi.refreshToken>).mockRejectedValue(mockError)

      await expect(userStore.refreshAccessToken(mockRefreshToken)).rejects.toThrow('刷新令牌失败')
    })
  })

  describe('logout 方法', () => {
    it('应该正确登出', async () => {
      const mockResponse = {
        code: 200,
        data: null,
        message: '登出成功'
      }

      ;(userApi.logout as vi.MockedFunction<typeof userApi.logout>).mockResolvedValue(mockResponse)

      await userStore.logout()

      expect(userApi.logout).toHaveBeenCalled()
      expect(userStore.token).toBe('')
      expect(userStore.userInfo).toBeNull()
      expect(userStore.permissions).toEqual([])
      expect(userStore.roles).toEqual([])
      expect(removeToken).toHaveBeenCalled()
    })

    it('应该处理登出失败的情况', async () => {
      const mockError = new Error('登出失败')

      ;(userApi.logout as vi.MockedFunction<typeof userApi.logout>).mockRejectedValue(mockError)

      await userStore.logout()

      // 即使登出失败，也应该清除本地状态
      expect(userStore.token).toBe('')
      expect(userStore.userInfo).toBeNull()
      expect(userStore.permissions).toEqual([])
      expect(userStore.roles).toEqual([])
      expect(removeToken).toHaveBeenCalled()
    })
  })

  describe('重置状态方法', () => {
    it('应该正确重置状态', () => {
      // 先设置一些状态
      userStore.token = 'mock-token'
      userStore.userInfo = {
        userId: 1,
        username: 'admin',
        nickname: '管理员',
        email: 'admin@example.com',
        phone: '13800138000',
        avatar: '',
        roles: ['admin'],
        permissions: ['user:list'],
        createTime: '2024-01-01 00:00:00',
        lastLoginTime: '2024-01-01 00:00:00'
      }
      userStore.permissions = ['user:list']
      userStore.roles = ['admin']

      // 重置状态
      userStore.$reset()

      // 验证状态是否被重置
      expect(userStore.token).toBe('')
      expect(userStore.userInfo).toBeNull()
      expect(userStore.permissions).toEqual([])
      expect(userStore.roles).toEqual([])
    })
  })

  describe('计算属性测试', () => {
    it('getPermissions 应该返回正确的权限列表', () => {
      userStore.permissions = ['user:list', 'user:add']
      expect(userStore.getPermissions).toEqual(['user:list', 'user:add'])
    })

    it('getRoles 应该返回正确的角色列表', () => {
      userStore.roles = ['admin', 'user']
      expect(userStore.getRoles).toEqual(['admin', 'user'])
    })

    it('isLoggedIn 应该在有令牌时返回 true', () => {
      userStore.token = 'mock-token'
      expect(userStore.isLoggedIn).toBe(true)
    })

    it('isLoggedIn 应该在没有令牌时返回 false', () => {
      userStore.token = ''
      expect(userStore.isLoggedIn).toBe(false)
    })
  })
})
