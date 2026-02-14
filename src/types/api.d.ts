export interface ApiResponse<T = any> {
  code: number
  data: T
  message: string
  success: boolean
}

export interface PaginationParams {
  pageNum: number
  pageSize: number
}

export interface PaginationResponse<T = any> {
  list: T[]
  total: number
  pageNum: number
  pageSize: number
  pages: number
}

export interface LoginParams {
  username: string
  password: string
  captcha?: string
  uuid?: string
}

export interface LoginResponse {
  token: string
  expiresIn: number
}

export interface UserInfo {
  id: number
  username: string
  name: string
  avatar: string
  email: string
  phone: string
  role: string
  status: string
  createTime: string
  lastLoginTime: string
  roles?: string[]
  permissions?: string[]
}

export interface MenuItem {
  id: string
  name: string
  path: string
  icon?: string
  component?: string
  redirect?: string
  parentId?: string
  sort: number
  status: number
  children?: MenuItem[]
}

export interface RoleInfo {
  id: string
  name: string
  code: string
  status: number
  permissions: string[]
  createTime: string
}

export interface DictItem {
  id: string
  label: string
  value: string
  type: string
  sort: number
  status: number
}

export interface LogItem {
  id: string
  module: string
  action: string
  method: string
  url: string
  ip: string
  userAgent: string
  params?: string
  result?: string
  status: number
  errorMsg?: string
  duration: number
  createTime: string
  creatorName: string
}
