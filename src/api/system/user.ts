import { get, post, put, del } from '../core'
import type {
  ApiResponse,
  LoginParams,
  LoginResponse,
  UserInfo,
  PaginationParams,
  PaginationResponse
} from '@/types/api'

export const userApi = {
  login: (params: LoginParams) => {
    return post<any, ApiResponse<LoginResponse>>('/auth/login', params)
  },

  register: (params: any) => {
    return post<any, ApiResponse<void>>('/auth/register', params)
  },

  logout: (params?: any) => {
    return post<any, ApiResponse<void>>('/auth/logout', params)
  },

  getUserInfo: () => {
    return get<any, ApiResponse<UserInfo>>('/auth/profile')
  },

  refreshToken: (params: { refreshToken: string }) => {
    return post<any, ApiResponse<LoginResponse>>('/auth/refresh', params)
  },

  changePassword: (params: { oldPassword: string; newPassword: string }) => {
    return post<any, ApiResponse<void>>('/user/change-password', params)
  },

  getList: (params: PaginationParams & { username?: string; status?: number }) => {
    return get<any, ApiResponse<PaginationResponse<UserInfo>>>('/user/page', params)
  },

  getById: (id: string) => {
    return get<any, ApiResponse<UserInfo>>(`/user/${id}`)
  },

  getByUsername: (username: string) => {
    return get<any, ApiResponse<UserInfo>>(`/user/username/${username}`)
  },

  create: (data: Partial<UserInfo>) => {
    return post<any, ApiResponse<UserInfo>>('/user', data)
  },

  update: (id: string, data: Partial<UserInfo>) => {
    return put<any, ApiResponse<UserInfo>>(`/user/${id}`, data)
  },

  delete: (id: string) => {
    return del<any, ApiResponse<void>>(`/user/${id}`)
  }
}

export default userApi
