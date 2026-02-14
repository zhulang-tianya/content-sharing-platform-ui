import { get, post, put, del } from '../core'
import type { ApiResponse, LoginParams, LoginResponse, UserInfo, PaginationParams, PaginationResponse } from '@/types/api'

export const userApi = {
  login: (params: LoginParams) => {
    return post<ApiResponse<LoginResponse>>('/auth/login', params)
  },

  logout: () => {
    return post<ApiResponse<void>>('/auth/logout')
  },

  getUserInfo: () => {
    return get<ApiResponse<UserInfo>>('/user/info')
  },

  getList: (params: PaginationParams & { username?: string; status?: number }) => {
    return get<ApiResponse<PaginationResponse<UserInfo>>>('/user/list', params)
  },

  getById: (id: string) => {
    return get<ApiResponse<UserInfo>>(`/user/${id}`)
  },

  create: (data: Partial<UserInfo>) => {
    return post<ApiResponse<UserInfo>>('/user', data)
  },

  update: (id: string, data: Partial<UserInfo>) => {
    return put<ApiResponse<UserInfo>>(`/user/${id}`, data)
  },

  delete: (id: string) => {
    return del<ApiResponse<void>>(`/user/${id}`)
  },

  batchDelete: (ids: string[]) => {
    return post<ApiResponse<void>>('/user/batch-delete', { ids })
  },

  updateStatus: (id: string, status: number) => {
    return put<ApiResponse<void>>(`/user/${id}/status`, { status })
  },

  resetPassword: (id: string) => {
    return put<ApiResponse<void>>(`/user/${id}/reset-password`)
  }
}

export default userApi
