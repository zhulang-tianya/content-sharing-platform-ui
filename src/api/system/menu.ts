import { get, post, put, del } from '../core'
import type { ApiResponse, MenuItem } from '@/types/api'

export const menuApi = {
  getList: (params?: { name?: string; status?: number }) => {
    return get<ApiResponse<MenuItem[]>>('/menu/list', params)
  },

  getTree: () => {
    return get<ApiResponse<MenuItem[]>>('/menu/tree')
  },

  getById: (id: string) => {
    return get<ApiResponse<MenuItem>>(`/menu/${id}`)
  },

  create: (data: Partial<MenuItem>) => {
    return post<ApiResponse<MenuItem>>('/menu', data)
  },

  update: (id: string, data: Partial<MenuItem>) => {
    return put<ApiResponse<MenuItem>>(`/menu/${id}`, data)
  },

  delete: (id: string) => {
    return del<ApiResponse<void>>(`/menu/${id}`)
  },

  updateStatus: (id: string, status: number) => {
    return put<ApiResponse<void>>(`/menu/${id}/status`, { status })
  },

  getUserMenus: () => {
    return get<ApiResponse<MenuItem[]>>('/menu/user-menus')
  }
}

export default menuApi
