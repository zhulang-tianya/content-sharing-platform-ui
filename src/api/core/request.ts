import axios, {
  AxiosInstance,
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig
} from 'axios'
import { checkStatus } from './checkStatus'
import { getToken } from '@/utils/auth/token'
import { message } from '@/utils/common/message'
import { handleMockRequest } from '../mock'

const baseURL = import.meta.env.VITE_API_BASE_URL
const useMock = import.meta.env.VITE_USE_MOCK === 'true'

const service: AxiosInstance = axios.create({
  baseURL,
  timeout: 30 * 1000,
  headers: {
    'Content-Type': 'application/json;charset=UTF-8'
  }
})

service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = getToken()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  error => {
    message.error('请求参数错误')
    return Promise.reject(error)
  }
)

service.interceptors.response.use(
  (response: AxiosResponse) => {
    const { data } = response
    const { code, message: msg } = data

    if (code === 200 || code === 0) {
      return data
    }

    message.error(msg || '请求失败')
    return Promise.reject(new Error(msg || 'Error'))
  },
  error => {
    const { response } = error
    if (response) {
      checkStatus(response.status, response.data?.message)
    } else {
      message.error('网络连接异常，请检查网络')
    }
    return Promise.reject(error)
  }
)

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'

export interface RequestOptions<T = any, R = any> {
  url: string
  method?: HttpMethod
  data?: T
  params?: T
  headers?: any
  timeout?: number
  useMockFallback?: boolean
}

export const request = <T = any, R = any>(options: RequestOptions<T, R>): Promise<R> => {
  const { url, method = 'GET', data, params, headers, timeout, useMockFallback = false } = options

  if (useMock) {
    return handleMockRequest<R>(url, method, data || params)
  }

  const config: AxiosRequestConfig = {
    url,
    method,
    data,
    params,
    headers,
    timeout
  }

  return service
    .request(config)
    .then(res => res.data as R)
    .catch(error => {
      if (useMockFallback) {
        console.warn(`API调用失败，使用mock数据作为 fallback: ${url}`, error)
        return handleMockRequest<R>(url, method, data || params)
      }
      return Promise.reject(error)
    })
}

export const get = <T = any, R = any>(
  url: string,
  params?: T,
  headers?: any,
  useMockFallback?: boolean
): Promise<R> => {
  return request<T, R>({ url, method: 'GET', params, headers, useMockFallback })
}

export const post = <T = any, R = any>(
  url: string,
  data?: T,
  headers?: any,
  useMockFallback?: boolean
): Promise<R> => {
  return request<T, R>({ url, method: 'POST', data, headers, useMockFallback })
}

export const put = <T = any, R = any>(
  url: string,
  data?: T,
  headers?: any,
  useMockFallback?: boolean
): Promise<R> => {
  return request<T, R>({ url, method: 'PUT', data, headers, useMockFallback })
}

export const del = <T = any, R = any>(
  url: string,
  params?: T,
  headers?: any,
  useMockFallback?: boolean
): Promise<R> => {
  return request<T, R>({ url, method: 'DELETE', params, headers, useMockFallback })
}

export default service
