import { defineStore } from 'pinia'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { userApi } from '@/api/system/user'
import type { UserInfo, LoginResponse } from '@/types/api'
import type { Nullable } from '@/types/global'

interface UserState {
  token: string
  refreshToken: string
  userInfo: Nullable<UserInfo>
  permissions: string[]
  roles: string[]
  lastFetchTime: number
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: getToken() || '',
    refreshToken: '',
    userInfo: null,
    permissions: [],
    roles: [],
    lastFetchTime: 0
  }),

  getters: {
    getToken(): string {
      return this.token
    },
    getRefreshToken(): string {
      return this.refreshToken
    },
    getUserInfo(): Nullable<UserInfo> {
      return this.userInfo
    },
    getPermissions(): string[] {
      return this.permissions
    },
    getRoles(): string[] {
      return this.roles
    },
    isLoggedIn(): boolean {
      return !!this.token
    },
    isTokenExpired(): boolean {
      // 简单的令牌过期检查，实际项目中可能需要更复杂的逻辑
      return Date.now() - this.lastFetchTime > 3600000 // 1小时
    }
  },

  actions: {
    setTokenAction(loginResponse: LoginResponse) {
      this.token = loginResponse.token
      this.refreshToken = loginResponse.refreshToken
      setToken(loginResponse)
      this.lastFetchTime = Date.now()
    },

    setUserInfo(userInfo: UserInfo) {
      this.userInfo = userInfo
      this.permissions = userInfo.permissions || []
      this.roles = userInfo.roles || []
      this.lastFetchTime = Date.now()
    },

    async fetchUserInfo() {
      try {
        const response = await userApi.getUserInfo()
        if (response.code === 200) {
          this.setUserInfo(response.data)
          return {
            userInfo: response.data,
            permissions: response.data.permissions,
            roles: response.data.roles
          }
        } else {
          throw new Error(response.message || '获取用户信息失败')
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
        throw error
      }
    },

    async refreshAccessToken(refreshToken: string) {
      try {
        const response = await userApi.refreshToken({ refreshToken })
        if (response.code === 200) {
          this.token = response.data.token
          this.refreshToken = response.data.refreshToken
          setToken(response.data)
          this.lastFetchTime = Date.now()
          return response.data.token
        } else {
          throw new Error(response.message || '刷新令牌失败')
        }
      } catch (error) {
        console.error('刷新令牌失败:', error)
        this.logout()
        throw error
      }
    },

    hasPermission(permission: string): boolean {
      // 管理员拥有所有权限
      if (this.roles.includes('admin')) {
        return true
      }
      // 检查是否拥有指定权限
      return this.permissions.includes(permission)
    },

    hasRole(role: string): boolean {
      return this.roles.includes(role)
    },

    async logout() {
      try {
        await userApi.logout()
      } catch (error) {
        console.error('登出失败:', error)
      } finally {
        this.token = ''
        this.refreshToken = ''
        this.userInfo = null
        this.permissions = []
        this.roles = []
        this.lastFetchTime = 0
        removeToken()
      }
    }
  },

  persist: {
    key: 'user-store',
    paths: ['token', 'refreshToken', 'roles', 'permissions']
  }
})

export function useUserStoreWithOut() {
  return useUserStore()
}
