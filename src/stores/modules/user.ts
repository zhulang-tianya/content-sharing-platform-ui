import { defineStore } from 'pinia'
import { getToken, setToken, removeToken } from '@/utils/auth'
import type { UserInfo } from '@/types/api'
import type { Nullable } from '@/types/global'

interface UserState {
  token: string
  userInfo: Nullable<UserInfo>
  permissions: string[]
  roles: string[]
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    token: getToken() || '',
    userInfo: null,
    permissions: [],
    roles: []
  }),

  getters: {
    getToken(): string {
      return this.token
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
      return !!this.token && !!this.userInfo
    }
  },

  actions: {
    setTokenAction(token: string) {
      this.token = token
      setToken(token)
    },

    setUserInfo(userInfo: UserInfo) {
      this.userInfo = userInfo
    },

    setPermissions(permissions: string[]) {
      this.permissions = permissions
    },

    setRoles(roles: string[]) {
      this.roles = roles
    },

    async fetchUserInfo() {
      const mockUserInfo: UserInfo = {
        id: 1,
        name: 'Admin',
        username: 'admin',
        avatar: '',
        email: 'admin@example.com',
        phone: '13800138000',
        role: 'admin',
        status: 'enabled',
        createTime: new Date().toISOString(),
        lastLoginTime: new Date().toISOString()
      }
      const mockPermissions = [
        'system:user:list',
        'system:role:list',
        'system:menu:list',
        'system:dict:list',
        'system:log:list',
        'content:list',
        'content:add',
        'content:category:list',
        'statistics:list',
        'system:settings:list'
      ]
      const mockRoles = ['admin']
      this.setUserInfo(mockUserInfo)
      this.setPermissions(mockPermissions)
      this.setRoles(mockRoles)
      return { userInfo: mockUserInfo, permissions: mockPermissions, roles: mockRoles }
    },

    logout() {
      this.token = ''
      this.userInfo = null
      this.permissions = []
      this.roles = []
      removeToken()
    }
  },

  persist: {
    key: 'user-store',
    paths: ['token']
  }
})

export function useUserStoreWithOut() {
  return useUserStore()
}
