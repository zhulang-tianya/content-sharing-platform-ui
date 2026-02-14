# 内容分享平台 UI

一个基于 Vue 3 + TypeScript + Vite 的现代化内容分享平台前端项目，集成了完整的工程化配置、组件库、工具函数库和权限管理系统。

## ✨ 特性

- 🚀 **Vue 3 + TypeScript** - 最新的 Vue 3 组合式 API 和完整的 TypeScript 支持
- ⚡ **Vite** - 极速的开发体验和构建速度
- 🎨 **Element Plus** - 强大的 UI 组件库
- 📦 **Pinia** - 新一代状态管理工具
- 🔐 **权限管理** - 完整的 RBAC 权限控制
- 🛠️ **工程化** - ESLint + Prettier + Stylelint + Husky
- 📝 **自动导入** - 组件和 API 自动导入
- 🎯 **模块化** - 清晰的目录结构和模块划分
- 📊 **单元测试** - Vitest 测试框架

## 📦 目录结构

```
/
├── src/                    # 源码目录
│   ├── api/                # API 接口管理
│   │   ├── core/           # 核心封装 (Axios)
│   │   ├── system/         # 系统管理 API
│   │   ├── content/        # 内容管理 API
│   │   └── index.ts        # API 导出
│   ├── assets/             # 静态资源
│   ├── components/         # 通用组件
│   │   ├── Button/         # 按钮组件
│   │   ├── Card/           # 卡片组件
│   │   ├── Description/    # 描述组件
│   │   ├── Form/           # 表单组件
│   │   ├── Icon/           # 图标组件
│   │   ├── Modal/          # 弹窗组件
│   │   ├── Table/          # 表格组件
│   │   ├── Upload/         # 上传组件
│   │   └── ChartComponent.vue # 图表组件
│   ├── composables/        # 组合式函数
│   │   ├── usePermission.ts # 权限控制
│   │   ├── useLoading.ts   # 加载状态
│   │   ├── useTable.ts     # 表格逻辑
│   │   ├── useForm.ts      # 表单逻辑
│   │   ├── useModal.ts     # 弹窗逻辑
│   │   └── index.ts        # 组合式函数导出
│   ├── directives/         # 自定义指令
│   │   ├── permission.ts   # 权限指令
│   │   ├── loading.ts      # 加载指令
│   │   ├── clickOutside.ts # 点击外部
│   │   └── index.ts        # 指令导出
│   ├── layouts/            # 布局组件
│   │   ├── default/        # 默认布局
│   │   ├── blank/          # 空白布局
│   │   └── index.ts        # 布局导出
│   ├── router/             # 路由配置
│   │   ├── routes/         # 路由定义
│   │   ├── guards/         # 路由守卫
│   │   ├── helper/         # 路由辅助
│   │   └── index.ts        # 路由导出
│   ├── stores/             # 状态管理
│   │   ├── modules/        # Store 模块
│   │   ├── plugins/        # Store 插件
│   │   └── index.ts        # Store 导出
│   ├── styles/             # 全局样式
│   │   ├── global.scss     # 全局样式
│   │   └── variables.scss  # 变量定义
│   ├── types/              # 类型定义
│   ├── utils/              # 工具函数
│   │   ├── auth/           # 认证工具
│   │   ├── cache/          # 缓存工具
│   │   ├── common/         # 通用工具
│   │   ├── date/           # 日期工具
│   │   ├── tree/           # 树形工具
│   │   └── index.ts        # 工具函数导出
│   ├── views/              # 页面视图
│   │   ├── admin/          # 后台管理
│   │   ├── error/          # 错误页面
│   │   ├── LoginView.vue   # 登录页面
│   │   └── RegisterView.vue # 注册页面
│   ├── App.vue             # 根组件
│   ├── main.ts             # 入口文件
│   └── vite-env.d.ts       # Vite 类型声明
├── tests/                  # 测试目录
│   ├── composables/        # 组合式函数测试
│   ├── utils/              # 工具函数测试
│   ├── views/              # 页面测试
│   └── setup.ts            # 测试配置
├── public/                 # 静态资源
├── dist/                   # 构建产物
├── types/                  # 自动生成的类型
└── README.md               # 项目说明
```

## 🚀 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0 (推荐) 或 npm >= 9.0.0

### 安装依赖

```bash
# 使用 pnpm
pnpm install

# 使用 npm
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 📜 脚本命令

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器 |
| `npm run build` | 构建生产版本 |
| `npm run preview` | 预览生产版本 |
| `npm run lint` | 代码检查和修复 |
| `npm run lint:style` | 样式检查和修复 |
| `npm run format` | 代码格式化 |
| `npm run type-check` | TypeScript 类型检查 |
| `npm run test` | 运行测试（监听模式） |
| `npm run test:run` | 运行测试（单次） |
| `npm run test:coverage` | 运行测试并生成覆盖率报告 |

## 🔧 技术栈

### 核心框架
- [Vue 3](https://vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集
- [Vite](https://vitejs.dev/) - 下一代前端构建工具

### UI 组件
- [Element Plus](https://element-plus.org/) - Vue 3 组件库
- [@element-plus/icons-vue](https://github.com/element-plus/element-plus-icons) - Element Plus 图标

### 状态管理
- [Pinia](https://pinia.vuejs.org/) - Vue 状态管理

### 路由
- [Vue Router](https://router.vuejs.org/) - Vue.js 官方路由

### 工具库
- [Axios](https://axios-http.com/) - HTTP 客户端
- [Day.js](https://day.js.org/) - 日期处理库
- [ECharts](https://echarts.apache.org/) - 交互式图表库

### 自动导入
- [unplugin-auto-import](https://github.com/antfu/unplugin-auto-import) - 自动导入 API
- [unplugin-vue-components](https://github.com/antfu/unplugin-vue-components) - 自动导入组件

### 样式处理
- [Sass](https://sass-lang.com/) - CSS 预处理器

### 代码规范
- [ESLint](https://eslint.org/) - JavaScript 代码检查
- [Prettier](https://prettier.io/) - 代码格式化
- [Stylelint](https://stylelint.io/) - CSS/SCSS 代码检查

### 测试
- [Vitest](https://vitest.dev/) - 单元测试框架
- [@vue/test-utils](https://test-utils.vuejs.org/) - Vue 组件测试工具
- [happy-dom](https://github.com/capricorn86/happy-dom) - 浏览器环境模拟

## 📖 功能模块

### 认证系统
- 登录页面
- 注册页面

### 个人中心
- 个人资料
- 账户设置
- 系统设置

### 内容管理
- 内容列表
- 内容添加
- 分类管理

### 系统管理
- 用户管理
- 角色管理
- 菜单管理
- 字典管理
- 操作日志

### 系统功能
- 仪表盘
- 通知管理
- 统计分析

### 错误页面
- 403 权限不足
- 404 页面不存在
- 500 服务器错误

## 🎨 主题配置

项目支持深色/浅色主题切换，主题配置位于 `src/styles/variables.scss`。

## 📝 开发规范

### 命名规范
- 文件夹：kebab-case (例如: `user-info`)
- 组件文件：PascalCase (例如: `UserInfo.vue`)
- 工具函数：camelCase (例如: `formatDate.ts`)
- 常量：UPPER_SNAKE_CASE (例如: `API_BASE_URL`)

### Git 提交规范
- `feat`: 新功能
- `fix`: 修复 Bug
- `docs`: 文档更新
- `style`: 代码格式调整
- `refactor`: 代码重构
- `test`: 测试相关
- `chore`: 构建/工具相关

## 📄 License

MIT License © 2026

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

1. Fork content-sharing-platform-ui 仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'feat: add some feature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 创建 Pull Request
