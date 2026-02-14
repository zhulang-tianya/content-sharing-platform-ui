import { get, post, put, del } from '../core'
import type { ApiResponse } from '@/types/api'

export interface Category {
  id: string
  name: string
  parentId: string
  parentName?: string
  icon: string
  sort: number
  status: number
  contentCount: number
  createTime: string
  updateTime: string
  children?: Category[]
}

export const categoryApi = {
  getList: (params?: { name?: string; status?: number }) => {
    return get<any, ApiResponse<Category[]>>('/category/list', params)
  },

  getTree: () => {
    return get<any, ApiResponse<Category[]>>('/category/tree')
  },

  getById: (id: string) => {
    return get<any, ApiResponse<Category>>(`/category/${id}`)
  },

  create: (data: Partial<Category>) => {
    return post<any, ApiResponse<Category>>('/category', data)
  },

  update: (id: string, data: Partial<Category>) => {
    return put<any, ApiResponse<Category>>(`/category/${id}`, data)
  },

  delete: (id: string) => {
    return del<any, ApiResponse<void>>(`/category/${id}`)
  },

  batchDelete: (ids: string[]) => {
    return post<any, ApiResponse<void>>('/category/batch-delete', { ids })
  },

  updateStatus: (id: string, status: number) => {
    return put<any, ApiResponse<void>>(`/category/${id}/status`, { status })
  }
}

export default categoryApi
