import { describe, it, expect, vi, beforeEach } from 'vitest'
import { userApi } from '@/api/system/user'
import { post, get, put, del } from '@/api/core'

// Mock API 核心方法
vi.mock('@/api/core', () => ({
  post: vi.fn(),
  get: vi.fn(),
  put: vi.fn(),
  del: vi.fn()
}))

describe('User API 测试', () => {
  beforeEach(() => {
    // 重置所有 mock
    vi.clearAllMocks()
  })

  describe('login 方法', () => {
    it('应该正确调用登录接口', async () => {
      const loginParams = {
        username: 'admin',
        password: 'password123'
      }
      const mockResponse = {
        code: 200,
        data: {
          token: 'mock-token',
          refreshToken: 'mock-refresh-token'
        },
        message: '登录成功'
      }

      ;(post as vi.MockedFunction<typeof post>).mockResolvedValue(mockResponse)

      const result = await userApi.login(loginParams)

      expect(post).toHaveBeenCalledWith('/auth/login', loginParams)
      expect(result).toEqual(mockResponse)
    })

    it('应该处理登录失败的情况', async () => {
      const loginParams = {
        username: 'admin',
        password: 'wrong-password'
      }
      const mockError = new Error('登录失败')

      ;(post as vi.MockedFunction<typeof post>).mockRejectedValue(mockError)

      await expect(userApi.login(loginParams)).rejects.toThrow('登录失败')
    })
  })

  describe('register 方法', () => {
    it('应该正确调用注册接口', async () => {
      const registerParams = {
        username: 'newuser',
        password: 'password123',
        nickname: '新用户',
        email: 'newuser@example.com',
        phone: '13800138000'
      }
      const mockResponse = {
        code: 200,
        data: null,
        message: '注册成功'
      }

      ;(post as vi.MockedFunction<typeof post>).mockResolvedValue(mockResponse)

      const result = await userApi.register(registerParams)

      expect(post).toHaveBeenCalledWith('/auth/register', registerParams)
      expect(result).toEqual(mockResponse)
    })
  })

  describe('getUserInfo 方法', () => {
    it('应该正确调用获取用户信息接口', async () => {
      const mockResponse = {
        code: 200,
        data: {
          userId: 1,
          username: 'admin',
          nickname: '管理员',
          email: 'admin@example.com',
          phone: '13800138000',
          avatar: '',
          roles: ['admin'],
          permissions: ['user:list', 'user:add', 'user:edit', 'user:delete'],
          createTime: '2024-01-01 00:00:00',
          lastLoginTime: '2024-01-01 00:00:00'
        },
        message: '获取成功'
      }

      ;(get as vi.MockedFunction<typeof get>).mockResolvedValue(mockResponse)

      const result = await userApi.getUserInfo()

      expect(get).toHaveBeenCalledWith('/auth/profile')
      expect(result).toEqual(mockResponse)
    })
  })

  describe('update 方法', () => {
    it('应该正确调用更新用户信息接口', async () => {
      const userId = '1'
      const updateParams = {
        nickname: '更新的昵称',
        email: 'updated@example.com',
        phone: '13900139000',
        avatar: 'updated-avatar.png'
      }
      const mockResponse = {
        code: 200,
        data: null,
        message: '更新成功'
      }

      ;(put as vi.MockedFunction<typeof put>).mockResolvedValue(mockResponse)

      const result = await userApi.update(userId, updateParams)

      expect(put).toHaveBeenCalledWith(`/user/${userId}`, updateParams)
      expect(result).toEqual(mockResponse)
    })
  })

  describe('changePassword 方法', () => {
    it('应该正确调用修改密码接口', async () => {
      const changePasswordParams = {
        oldPassword: 'old-password',
        newPassword: 'new-password123'
      }
      const mockResponse = {
        code: 200,
        data: null,
        message: '密码修改成功'
      }

      ;(post as vi.MockedFunction<typeof post>).mockResolvedValue(mockResponse)

      const result = await userApi.changePassword(changePasswordParams)

      expect(post).toHaveBeenCalledWith('/user/change-password', changePasswordParams)
      expect(result).toEqual(mockResponse)
    })
  })

  describe('refreshToken 方法', () => {
    it('应该正确调用刷新令牌接口', async () => {
      const refreshTokenParams = {
        refreshToken: 'mock-refresh-token'
      }
      const mockResponse = {
        code: 200,
        data: {
          token: 'new-mock-token',
          refreshToken: 'new-mock-refresh-token'
        },
        message: '令牌刷新成功'
      }

      ;(post as vi.MockedFunction<typeof post>).mockResolvedValue(mockResponse)

      const result = await userApi.refreshToken(refreshTokenParams)

      expect(post).toHaveBeenCalledWith('/auth/refresh', refreshTokenParams)
      expect(result).toEqual(mockResponse)
    })
  })

  describe('logout 方法', () => {
    it('应该正确调用登出接口', async () => {
      const mockResponse = {
        code: 200,
        data: null,
        message: '登出成功'
      }

      ;(post as vi.MockedFunction<typeof post>).mockResolvedValue(mockResponse)

      const result = await userApi.logout()

      expect(post).toHaveBeenCalledWith('/auth/logout', {})
      expect(result).toEqual(mockResponse)
    })
  })
})
