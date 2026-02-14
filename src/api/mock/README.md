# Mock 数据使用文档

本文档详细介绍了如何配置和使用项目中的 Mock 数据功能，以便在后端服务未部署完成时进行前端开发和测试。

## 1. 配置说明

### 1.1 环境变量配置

项目通过环境变量 `VITE_USE_MOCK` 来控制是否启用 Mock 模式：

- **开发环境**：在 `.env.development` 文件中配置
- **生产环境**：在 `.env.production` 文件中配置

```bash
# 启用 Mock 模式
VITE_USE_MOCK=true

# 禁用 Mock 模式（使用真实 API）
VITE_USE_MOCK=false
```

### 1.2 默认配置

- **开发环境**：默认启用 Mock 模式 (`VITE_USE_MOCK=true`)
- **生产环境**：默认禁用 Mock 模式 (`VITE_USE_MOCK=false`)

## 2. 使用方法

### 2.1 基本使用

当启用 Mock 模式后，所有的 API 调用都会自动使用 Mock 数据，无需修改任何代码。

```typescript
import { userApi } from '@/api/system/user'

// 当 VITE_USE_MOCK=true 时，会自动使用 Mock 数据
const loginResponse = await userApi.login({ username: 'admin', password: '123456' })

// 当 VITE_USE_MOCK=false 时，会调用真实 API
const userInfo = await userApi.getUserInfo()
```

### 2.2 Mock Fallback 功能

对于某些重要的 API 调用，可以启用 Mock Fallback 功能，当真实 API 调用失败时，会自动切换到 Mock 模式：

```typescript
import { get, post } from '@/api/core'

// 启用 Mock Fallback
const userInfo = await get('/auth/profile', null, null, true)

// 启用 Mock Fallback 的 POST 请求
const loginResponse = await post(
  '/auth/login',
  { username: 'admin', password: '123456' },
  null,
  true
)
```

## 3. Mock 数据结构

### 3.1 数据格式

Mock 数据的格式与真实 API 响应完全一致，确保前后端兼容性：

```typescript
// API 响应格式
interface ApiResponse<T> {
  code: number
  data: T
  message: string
}
```

### 3.2 模拟场景

Mock 数据包含了以下场景：

- **成功场景**：正常的 API 调用响应
- **失败场景**：模拟 API 调用失败的情况
- **网络延迟**：模拟真实网络请求的延迟（300ms）

### 3.3 模拟错误情况

| API          | 触发错误的条件                  | 错误信息         |
| ------------ | ------------------------------- | ---------------- |
| 登录         | username 或 password 为 'error' | 用户名或密码错误 |
| 注册         | username 为 'admin'             | 用户名已存在     |
| 刷新令牌     | refreshToken 为 'error'         | 刷新令牌失败     |
| 修改密码     | oldPassword 为 'error'          | 原密码错误       |
| 获取用户详情 | 用户 ID 为 999                  | 用户不存在       |
| 更新用户     | 用户 ID 为 999                  | 用户不存在       |
| 删除用户     | 用户 ID 为 999                  | 用户不存在       |
| 创建用户     | username 为 'admin'             | 用户名已存在     |

## 4. 切换数据获取模式

### 4.1 开发环境

1. 打开 `.env.development` 文件
2. 修改 `VITE_USE_MOCK` 的值
3. 保存文件，Vite 会自动重新加载配置

### 4.2 生产环境

1. 打开 `.env.production` 文件
2. 修改 `VITE_USE_MOCK` 的值
3. 重新构建项目：`npm run build`

## 5. 示例代码

### 5.1 登录功能

```typescript
import { userApi } from '@/api/system/user'

// 登录
async function login() {
  try {
    // 使用 Mock 数据（当 VITE_USE_MOCK=true 时）
    const response = await userApi.login({
      username: 'admin',
      password: '123456'
    })

    if (response.code === 200) {
      console.log('登录成功', response.data)
    }
  } catch (error) {
    console.error('登录失败', error)
  }
}

// 测试登录失败的情况
async function testLoginError() {
  try {
    const response = await userApi.login({
      username: 'error', // 触发错误
      password: '123456'
    })
  } catch (error) {
    console.error('预期的登录失败', error)
  }
}
```

### 5.2 获取用户信息

```typescript
import { userApi } from '@/api/system/user'

// 获取用户信息
async function getUserInfo() {
  try {
    // 使用 Mock Fallback，当真实 API 失败时使用 Mock 数据
    const response = await userApi.getUserInfo()

    if (response.code === 200) {
      console.log('获取用户信息成功', response.data)
    }
  } catch (error) {
    console.error('获取用户信息失败', error)
  }
}
```

## 6. 自定义 Mock 数据

如果需要修改或扩展 Mock 数据，可以编辑以下文件：

- **用户相关**：`src/api/mock/data/user.ts`
- **其他模块**：可以在 `src/api/mock/data/` 目录下创建新的模块文件

### 6.1 添加新的 Mock 数据

1. 在 `src/api/mock/data/` 目录下创建新的模块文件
2. 在 `src/api/mock/index.ts` 中导入并注册新的 Mock 数据
3. 在 `matchMockResponse` 函数中添加新的 URL 匹配规则

## 7. 注意事项

1. **数据一致性**：确保 Mock 数据的格式与真实 API 响应完全一致
2. **错误处理**：在生产环境中，建议禁用 Mock 模式
3. **性能考虑**：Mock 模式下不会产生真实的网络请求，适合开发和测试
4. **调试信息**：当使用 Mock Fallback 时，控制台会输出警告信息，便于调试

## 8. 故障排除

### 8.1 Mock 数据不生效

- 检查 `VITE_USE_MOCK` 配置是否正确
- 检查 URL 是否在 `matchMockResponse` 函数中正确匹配
- 检查浏览器控制台是否有错误信息

### 8.2 API 调用失败

- 检查网络连接是否正常
- 检查后端服务是否正常运行
- 考虑启用 Mock Fallback 功能

### 8.3 数据格式不一致

- 检查 Mock 数据的格式是否与真实 API 响应一致
- 检查 TypeScript 类型定义是否正确
