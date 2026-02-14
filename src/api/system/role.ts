import { get, post, put, del } from '../core'
import type { ApiResponse, RoleInfo, PaginationParams, PaginationResponse } from '@/types/api'

export const roleApi = {
  getList: (params: PaginationParams & { name?: string; status?: number }) => {
    return get<any, ApiResponse<PaginationResponse<RoleInfo>>>('/role/list', params)
  },

  getAll: () => {
    return get<any, ApiResponse<RoleInfo[]>>('/role/all')
  },

  getById: (id: string) => {
    return get<any, ApiResponse<RoleInfo>>(`/role/${id}`)
  },

  create: (data: Partial<RoleInfo>) => {
    return post<any, ApiResponse<RoleInfo>>('/role', data)
  },

  update: (id: string, data: Partial<RoleInfo>) => {
    return put<any, ApiResponse<RoleInfo>>(`/role/${id}`, data)
  },

  delete: (id: string) => {
    return del<any, ApiResponse<void>>(`/role/${id}`)
  },

  batchDelete: (ids: string[]) => {
    return post<any, ApiResponse<void>>('/role/batch-delete', { ids })
  },

  updateStatus: (id: string, status: number) => {
    return put<any, ApiResponse<void>>(`/role/${id}/status`, { status })
  },

  getPermissions: (id: string) => {
    return get<any, ApiResponse<string[]>>(`/role/${id}/permissions`)
  },

  updatePermissions: (id: string, permissions: string[]) => {
    return put<any, ApiResponse<void>>(`/role/${id}/permissions`, { permissions })
  }
}

export default roleApi
