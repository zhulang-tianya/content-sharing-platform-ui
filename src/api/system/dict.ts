import { get, post, put, del } from '../core'
import type { ApiResponse, DictItem, PaginationParams, PaginationResponse } from '@/types/api'

export const dictApi = {
  getList: (params: PaginationParams & { type?: string; label?: string }) => {
    return get<ApiResponse<PaginationResponse<DictItem>>>('/dict/list', params)
  },

  getByType: (type: string) => {
    return get<ApiResponse<DictItem[]>>(`/dict/type/${type}`)
  },

  getById: (id: string) => {
    return get<ApiResponse<DictItem>>(`/dict/${id}`)
  },

  create: (data: Partial<DictItem>) => {
    return post<ApiResponse<DictItem>>('/dict', data)
  },

  update: (id: string, data: Partial<DictItem>) => {
    return put<ApiResponse<DictItem>>(`/dict/${id}`, data)
  },

  delete: (id: string) => {
    return del<ApiResponse<void>>(`/dict/${id}`)
  },

  batchDelete: (ids: string[]) => {
    return post<ApiResponse<void>>('/dict/batch-delete', { ids })
  },

  updateStatus: (id: string, status: number) => {
    return put<ApiResponse<void>>(`/dict/${id}/status`, { status })
  }
}

export default dictApi
