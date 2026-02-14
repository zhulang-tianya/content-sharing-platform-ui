import { get, post, put, del } from '../core'
import type { ApiResponse, PaginationParams, PaginationResponse } from '@/types/api'

export interface Article {
  id: string
  title: string
  content: string
  summary: string
  categoryId: string
  categoryName: string
  tags: string[]
  cover: string
  viewCount: number
  likeCount: number
  commentCount: number
  status: number
  isTop: boolean
  isRecommend: boolean
  createTime: string
  updateTime: string
  author: string
  authorId: string
}

export const articleApi = {
  getList: (
    params: PaginationParams & { title?: string; categoryId?: string; status?: number }
  ) => {
    return get<any, ApiResponse<PaginationResponse<Article>>>('/article/list', params)
  },

  getById: (id: string) => {
    return get<any, ApiResponse<Article>>(`/article/${id}`)
  },

  create: (data: Partial<Article>) => {
    return post<any, ApiResponse<Article>>('/article', data)
  },

  update: (id: string, data: Partial<Article>) => {
    return put<any, ApiResponse<Article>>(`/article/${id}`, data)
  },

  delete: (id: string) => {
    return del<any, ApiResponse<void>>(`/article/${id}`)
  },

  batchDelete: (ids: string[]) => {
    return post<any, ApiResponse<void>>('/article/batch-delete', { ids })
  },

  updateStatus: (id: string, status: number) => {
    return put<any, ApiResponse<void>>(`/article/${id}/status`, { status })
  },

  publish: (id: string) => {
    return put<any, ApiResponse<void>>(`/article/${id}/publish`)
  },

  unpublish: (id: string) => {
    return put<any, ApiResponse<void>>(`/article/${id}/unpublish`)
  }
}

export default articleApi
