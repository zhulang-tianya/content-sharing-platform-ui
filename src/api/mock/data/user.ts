import type { ApiResponse, LoginResponse, UserInfo, PaginationResponse } from '@/types/api'

// 用户相关的Mock数据
export const userMockData = {
  // 登录响应
  login: {
    success: {
      code: 200,
      data: {
        token: 'mock-token-123456',
        refreshToken: 'mock-refresh-token-123456'
      } as LoginResponse,
      message: '登录成功'
    } as ApiResponse<LoginResponse>,
    error: {
      code: 401,
      data: null,
      message: '用户名或密码错误'
    } as ApiResponse<LoginResponse>
  },

  // 注册响应
  register: {
    success: {
      code: 200,
      data: null,
      message: '注册成功'
    } as ApiResponse<void>,
    error: {
      code: 400,
      data: null,
      message: '用户名已存在'
    } as ApiResponse<void>
  },

  // 获取用户信息响应
  getUserInfo: {
    success: {
      code: 200,
      data: {
        userId: 1,
        username: 'admin',
        nickname: '管理员',
        email: 'admin@example.com',
        phone: '13800138000',
        avatar: '',
        roles: ['admin'],
        permissions: [
          'user:list',
          'user:add',
          'user:edit',
          'user:delete',
          'content:list',
          'content:add',
          'content:edit',
          'content:delete'
        ],
        createTime: '2024-01-01 00:00:00',
        lastLoginTime: '2024-01-01 00:00:00',
        status: 1
      } as UserInfo,
      message: '获取成功'
    } as ApiResponse<UserInfo>,
    error: {
      code: 401,
      data: null,
      message: '未授权'
    } as ApiResponse<UserInfo>
  },

  // 刷新令牌响应
  refreshToken: {
    success: {
      code: 200,
      data: {
        token: 'mock-new-token-123456',
        refreshToken: 'mock-new-refresh-token-123456'
      } as LoginResponse,
      message: '令牌刷新成功'
    } as ApiResponse<LoginResponse>,
    error: {
      code: 401,
      data: null,
      message: '刷新令牌失败'
    } as ApiResponse<LoginResponse>
  },

  // 修改密码响应
  changePassword: {
    success: {
      code: 200,
      data: null,
      message: '密码修改成功'
    } as ApiResponse<void>,
    error: {
      code: 400,
      data: null,
      message: '原密码错误'
    } as ApiResponse<void>
  },

  // 登出响应
  logout: {
    success: {
      code: 200,
      data: null,
      message: '登出成功'
    } as ApiResponse<void>
  },

  // 获取用户列表响应
  getList: {
    success: {
      code: 200,
      data: {
        list: [
          {
            userId: 1,
            username: 'admin',
            nickname: '管理员',
            email: 'admin@example.com',
            phone: '13800138000',
            avatar: '',
            roles: ['admin'],
            permissions: ['user:list', 'user:add', 'user:edit', 'user:delete'],
            createTime: '2024-01-01 00:00:00',
            lastLoginTime: '2024-01-01 00:00:00',
            status: 1
          },
          {
            userId: 2,
            username: 'user1',
            nickname: '用户1',
            email: 'user1@example.com',
            phone: '13800138001',
            avatar: '',
            roles: ['user'],
            permissions: ['content:list', 'content:add'],
            createTime: '2024-01-02 00:00:00',
            lastLoginTime: '2024-01-02 00:00:00',
            status: 1
          },
          {
            userId: 3,
            username: 'user2',
            nickname: '用户2',
            email: 'user2@example.com',
            phone: '13800138002',
            avatar: '',
            roles: ['user'],
            permissions: ['content:list'],
            createTime: '2024-01-03 00:00:00',
            lastLoginTime: '2024-01-03 00:00:00',
            status: 0
          }
        ],
        total: 3,
        pageSize: 10,
        pageNum: 1,
        pages: 1
      } as PaginationResponse<UserInfo>,
      message: '获取成功'
    } as ApiResponse<PaginationResponse<UserInfo>>
  },

  // 获取用户详情响应
  getById: {
    success: {
      code: 200,
      data: {
        userId: 1,
        username: 'admin',
        nickname: '管理员',
        email: 'admin@example.com',
        phone: '13800138000',
        avatar: '',
        roles: ['admin'],
        permissions: ['user:list', 'user:add', 'user:edit', 'user:delete'],
        createTime: '2024-01-01 00:00:00',
        lastLoginTime: '2024-01-01 00:00:00',
        status: 1
      } as UserInfo,
      message: '获取成功'
    } as ApiResponse<UserInfo>,
    error: {
      code: 404,
      data: null,
      message: '用户不存在'
    } as ApiResponse<UserInfo>
  },

  // 创建用户响应
  create: {
    success: {
      code: 200,
      data: {
        userId: 4,
        username: 'newuser',
        nickname: '新用户',
        email: 'newuser@example.com',
        phone: '13800138004',
        avatar: '',
        roles: ['user'],
        permissions: ['content:list'],
        createTime: new Date().toISOString().replace('T', ' ').substring(0, 19),
        lastLoginTime: null,
        status: 1
      } as UserInfo,
      message: '创建成功'
    } as ApiResponse<UserInfo>,
    error: {
      code: 400,
      data: null,
      message: '用户名已存在'
    } as ApiResponse<UserInfo>
  },

  // 更新用户响应
  update: {
    success: {
      code: 200,
      data: {
        userId: 1,
        username: 'admin',
        nickname: '更新后的管理员',
        email: 'admin-updated@example.com',
        phone: '13800138000',
        avatar: '',
        roles: ['admin'],
        permissions: ['user:list', 'user:add', 'user:edit', 'user:delete'],
        createTime: '2024-01-01 00:00:00',
        lastLoginTime: '2024-01-01 00:00:00',
        status: 1
      } as UserInfo,
      message: '更新成功'
    } as ApiResponse<UserInfo>,
    error: {
      code: 404,
      data: null,
      message: '用户不存在'
    } as ApiResponse<UserInfo>
  },

  // 删除用户响应
  delete: {
    success: {
      code: 200,
      data: null,
      message: '删除成功'
    } as ApiResponse<void>,
    error: {
      code: 404,
      data: null,
      message: '用户不存在'
    } as ApiResponse<void>
  }
}
