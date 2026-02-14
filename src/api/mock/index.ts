import { userMockData } from './data/user'

// 统一的Mock数据管理
export const mockData = {
  user: userMockData
}

// Mock请求处理函数
export function handleMockRequest<T>(url: string, method: string, data?: any): Promise<T> {
  // 模拟网络延迟
  return new Promise(resolve => {
    setTimeout(() => {
      // 根据URL和方法匹配对应的mock数据
      const mockResponse = matchMockResponse(url, method, data)
      resolve(mockResponse as T)
    }, 300) // 300ms延迟，模拟真实网络请求
  })
}

// 根据URL和方法匹配对应的mock数据
function matchMockResponse(url: string, method: string, data?: any) {
  // 处理用户相关的请求
  if (url.startsWith('/auth/login') && method === 'POST') {
    // 模拟登录失败的情况
    if (data?.username === 'error' || data?.password === 'error') {
      return mockData.user.login.error
    }
    return mockData.user.login.success
  }

  if (url.startsWith('/auth/register') && method === 'POST') {
    // 模拟注册失败的情况
    if (data?.username === 'admin') {
      return mockData.user.register.error
    }
    return mockData.user.register.success
  }

  if (url.startsWith('/auth/profile') && method === 'GET') {
    return mockData.user.getUserInfo.success
  }

  if (url.startsWith('/auth/refresh') && method === 'POST') {
    // 模拟刷新令牌失败的情况
    if (data?.refreshToken === 'error') {
      return mockData.user.refreshToken.error
    }
    return mockData.user.refreshToken.success
  }

  if (url.startsWith('/auth/logout') && method === 'POST') {
    return mockData.user.logout.success
  }

  if (url.startsWith('/user/change-password') && method === 'POST') {
    // 模拟修改密码失败的情况
    if (data?.oldPassword === 'error') {
      return mockData.user.changePassword.error
    }
    return mockData.user.changePassword.success
  }

  if (url.startsWith('/user/page') && method === 'GET') {
    return mockData.user.getList.success
  }

  if (url.match(/\/user\/\d+/) && method === 'GET') {
    // 模拟获取用户详情失败的情况
    if (url.includes('/user/999')) {
      return mockData.user.getById.error
    }
    return mockData.user.getById.success
  }

  if (url.startsWith('/user') && method === 'POST') {
    // 模拟创建用户失败的情况
    if (data?.username === 'admin') {
      return mockData.user.create.error
    }
    return mockData.user.create.success
  }

  if (url.match(/\/user\/\d+/) && method === 'PUT') {
    // 模拟更新用户失败的情况
    if (url.includes('/user/999')) {
      return mockData.user.update.error
    }
    return mockData.user.update.success
  }

  if (url.match(/\/user\/\d+/) && method === 'DELETE') {
    // 模拟删除用户失败的情况
    if (url.includes('/user/999')) {
      return mockData.user.delete.error
    }
    return mockData.user.delete.success
  }

  // 默认返回成功响应
  return {
    code: 200,
    data: null,
    message: '请求成功'
  }
}
