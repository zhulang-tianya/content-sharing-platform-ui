import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import { checkStatus } from './checkStatus'
import { getToken } from '@/utils/auth/token'
import { message } from '@/utils/common/message'

const baseURL = import.meta.env.VITE_API_BASE_URL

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
  (error) => {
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
  (error) => {
    const { response } = error
    if (response) {
      checkStatus(response.status, response.data?.message)
    } else {
      message.error('网络连接异常，请检查网络')
    }
    return Promise.reject(error)
  }
)

export interface RequestOptions {
  url: string
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH'
  data?: any
  params?: any
  headers?: any
  timeout?: number
}

export const request = <T = any>(options: RequestOptions): Promise<T> => {
  const { url, method = 'GET', data, params, headers, timeout } = options
  
  const config: AxiosRequestConfig = {
    url,
    method,
    data,
    params,
    headers,
    timeout
  }
  
  return service.request<any, T>(config)
}

export const get = <T = any>(url: string, params?: any, headers?: any): Promise<T> => {
  return request<T>({ url, method: 'GET', params, headers })
}

export const post = <T = any>(url: string, data?: any, headers?: any): Promise<T> => {
  return request<T>({ url, method: 'POST', data, headers })
}

export const put = <T = any>(url: string, data?: any, headers?: any): Promise<T> => {
  return request<T>({ url, method: 'PUT', data, headers })
}

export const del = <T = any>(url: string, params?: any, headers?: any): Promise<T> => {
  return request<T>({ url, method: 'DELETE', params, headers })
}

export default service
