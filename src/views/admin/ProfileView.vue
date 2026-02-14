<template>
  <div class="profile-view">
    <div class="profile-header">
      <h1>个人中心</h1>
      <p>管理您的个人信息和账户设置</p>
    </div>

    <div class="profile-content">
      <!-- 侧边导航 -->
      <div class="profile-sidebar">
        <el-menu :default-active="activeTab" class="profile-menu" @select="handleMenuSelect">
          <el-menu-item index="info">
            <el-icon><User /></el-icon>
            <span>基本信息</span>
          </el-menu-item>
          <el-menu-item index="account">
            <el-icon><Setting /></el-icon>
            <span>账户设置</span>
          </el-menu-item>
          <el-menu-item index="preference">
            <el-icon><Sunny /></el-icon>
            <span>偏好配置</span>
          </el-menu-item>
          <el-menu-item index="security">
            <el-icon><Lock /></el-icon>
            <span>安全设置</span>
          </el-menu-item>
          <el-menu-item index="activity">
            <el-icon><Timer /></el-icon>
            <span>活动记录</span>
          </el-menu-item>
        </el-menu>
      </div>

      <!-- 主内容区域 -->
      <div class="profile-main">
        <!-- 基本信息 -->
        <div v-if="activeTab === 'info'" class="profile-section">
          <div class="section-header">
            <h2>基本信息</h2>
            <p>查看和编辑您的个人资料</p>
          </div>

          <div class="info-content">
            <div class="info-avatar">
              <el-avatar :size="120" class="avatar-large" :src="avatarUrl">
                <el-icon><User /></el-icon>
              </el-avatar>
              <el-button
                type="primary"
                plain
                size="small"
                class="avatar-upload-btn"
                :loading="loading.uploadAvatar"
                @click="triggerAvatarUpload"
              >
                <el-icon><Upload /></el-icon>
                更换头像
              </el-button>
              <input
                ref="avatarInputRef"
                type="file"
                accept="image/*"
                class="avatar-input"
                @change="handleAvatarChange"
              />
            </div>

            <el-form
              ref="userInfoFormRef"
              :model="userInfo"
              :rules="userInfoRules"
              class="info-form"
              label-width="120px"
            >
              <el-form-item label="用户名" prop="username">
                <el-input v-model="userInfo.username" placeholder="请输入用户名" disabled />
              </el-form-item>

              <el-form-item label="昵称" prop="nickname">
                <el-input v-model="userInfo.nickname" placeholder="请输入昵称" />
              </el-form-item>

              <el-form-item label="邮箱" prop="email">
                <el-input v-model="userInfo.email" placeholder="请输入邮箱" type="email" />
              </el-form-item>

              <el-form-item label="手机号" prop="phone">
                <el-input v-model="userInfo.phone" placeholder="请输入手机号" />
              </el-form-item>

              <el-form-item label="部门" prop="department">
                <el-select
                  v-model="userInfo.department"
                  placeholder="请选择部门"
                  popper-append-to-body
                >
                  <el-option label="技术部" value="tech" />
                  <el-option label="产品部" value="product" />
                  <el-option label="设计部" value="design" />
                  <el-option label="运营部" value="operation" />
                </el-select>
              </el-form-item>

              <el-form-item label="职位" prop="position">
                <el-input v-model="userInfo.position" placeholder="请输入职位" />
              </el-form-item>

              <el-form-item label="个人简介" prop="bio">
                <el-input
                  v-model="userInfo.bio"
                  placeholder="请输入个人简介"
                  type="textarea"
                  :rows="3"
                />
              </el-form-item>

              <el-form-item>
                <el-button type="primary" :loading="loading.saveUserInfo" @click="saveUserInfo">
                  保存修改
                </el-button>
                <el-button @click="resetUserInfo">重置</el-button>
              </el-form-item>
            </el-form>
          </div>
        </div>

        <!-- 账户设置 -->
        <div v-if="activeTab === 'account'" class="profile-section">
          <div class="section-header">
            <h2>账户设置</h2>
            <p>管理您的账户相关设置</p>
          </div>

          <div class="account-content">
            <el-card class="account-card">
              <template #header>
                <div class="card-header">
                  <span>修改密码</span>
                </div>
              </template>

              <el-form
                ref="passwordFormRef"
                :model="passwordForm"
                :rules="passwordFormRules"
                class="password-form"
                label-width="120px"
              >
                <el-form-item label="当前密码" prop="currentPassword">
                  <el-input
                    v-model="passwordForm.currentPassword"
                    type="password"
                    placeholder="请输入当前密码"
                  />
                </el-form-item>

                <el-form-item label="新密码" prop="newPassword">
                  <el-input
                    v-model="passwordForm.newPassword"
                    type="password"
                    placeholder="请输入新密码"
                  />
                </el-form-item>

                <el-form-item label="确认新密码" prop="confirmPassword">
                  <el-input
                    v-model="passwordForm.confirmPassword"
                    type="password"
                    placeholder="请确认新密码"
                  />
                </el-form-item>

                <el-form-item>
                  <el-button
                    type="primary"
                    :loading="loading.changePassword"
                    @click="changePassword"
                  >
                    修改密码
                  </el-button>
                </el-form-item>
              </el-form>
            </el-card>

            <el-card class="account-card">
              <template #header>
                <div class="card-header">
                  <span>登录设置</span>
                </div>
              </template>

              <div class="login-settings">
                <el-form-item label="登录保护">
                  <el-switch v-model="loginSettings.twoFactorAuth" @change="toggleTwoFactorAuth" />
                  <span class="switch-desc">开启两步验证，提高账户安全性</span>
                </el-form-item>

                <el-form-item label="登录历史">
                  <el-button link @click="viewLoginHistory">查看登录历史</el-button>
                </el-form-item>

                <el-form-item label="设备管理">
                  <el-button link @click="manageDevices">管理登录设备</el-button>
                </el-form-item>

                <el-form-item>
                  <el-button type="primary" :loading="preferenceLoading" @click="saveLoginSettings">
                    保存设置
                  </el-button>
                </el-form-item>
              </div>
            </el-card>
          </div>
        </div>

        <!-- 偏好配置 -->
        <div v-if="activeTab === 'preference'" class="profile-section">
          <div class="section-header">
            <h2>偏好配置</h2>
            <p>自定义您的使用体验</p>
          </div>

          <div class="preference-content">
            <el-card class="preference-card">
              <template #header>
                <div class="card-header">
                  <span>界面设置</span>
                </div>
              </template>

              <div class="interface-settings">
                <el-form label-width="120px">
                  <el-form-item label="默认首页">
                    <el-select
                      v-model="interfaceSettings.defaultHome"
                      placeholder="请选择默认首页"
                      popper-append-to-body
                    >
                      <el-option label="仪表盘" value="dashboard" />
                      <el-option label="内容管理" value="content" />
                      <el-option label="统计分析" value="statistics" />
                    </el-select>
                  </el-form-item>

                  <el-form-item label="语言设置">
                    <el-select
                      v-model="interfaceSettings.language"
                      placeholder="请选择语言"
                      popper-append-to-body
                    >
                      <el-option label="简体中文" value="zh-CN" />
                      <el-option label="English" value="en-US" />
                    </el-select>
                  </el-form-item>

                  <el-form-item label="时区设置">
                    <el-select
                      v-model="interfaceSettings.timezone"
                      placeholder="请选择时区"
                      popper-append-to-body
                    >
                      <el-option label="UTC+8 (中国标准时间)" value="Asia/Shanghai" />
                      <el-option label="UTC+0 (格林威治标准时间)" value="UTC" />
                      <el-option label="UTC-5 (美国东部时间)" value="America/New_York" />
                    </el-select>
                  </el-form-item>
                </el-form>
              </div>
            </el-card>

            <el-card class="preference-card">
              <template #header>
                <div class="card-header">
                  <span>通知设置</span>
                </div>
              </template>

              <div class="notification-settings">
                <el-form-item label="系统通知">
                  <el-switch v-model="notificationSettings.systemNotifications" />
                </el-form-item>

                <el-form-item label="邮件通知">
                  <el-switch v-model="notificationSettings.emailNotifications" />
                </el-form-item>

                <el-form-item label="站内信通知">
                  <el-switch v-model="notificationSettings.siteNotifications" />
                </el-form-item>

                <el-form-item label="活动通知">
                  <el-switch v-model="notificationSettings.activityNotifications" />
                </el-form-item>
              </div>
            </el-card>

            <div class="preference-actions">
              <el-button type="primary" :loading="preferenceLoading" @click="savePreferences">
                保存偏好设置
              </el-button>
            </div>
          </div>
        </div>

        <!-- 安全设置 -->
        <div v-if="activeTab === 'security'" class="profile-section">
          <div class="section-header">
            <h2>安全设置</h2>
            <p>保护您的账户安全</p>
          </div>

          <div class="security-content">
            <el-card class="security-card">
              <template #header>
                <div class="card-header">
                  <span>安全等级</span>
                </div>
              </template>

              <div class="security-level">
                <div class="level-indicator">
                  <el-progress :percentage="securityLevel" :color="getSecurityColor" />
                </div>
                <div class="level-desc">
                  <p>{{ getSecurityDesc }}</p>
                </div>
              </div>
            </el-card>

            <el-card class="security-card">
              <template #header>
                <div class="card-header">
                  <span>安全措施</span>
                </div>
              </template>

              <div class="security-measures">
                <div class="measure-item">
                  <el-checkbox
                    v-model="securityMeasures.twoFactorAuth"
                    @change="val => handleSecurityMeasureChange('twoFactorAuth', val)"
                  >
                    两步验证
                  </el-checkbox>
                  <span class="measure-desc">开启后登录需要验证码</span>
                </div>

                <div class="measure-item">
                  <el-checkbox
                    v-model="securityMeasures.emailVerification"
                    @change="val => handleSecurityMeasureChange('emailVerification', val)"
                  >
                    邮箱验证
                  </el-checkbox>
                  <span class="measure-desc">验证邮箱以提高安全性</span>
                </div>

                <div class="measure-item">
                  <el-checkbox
                    v-model="securityMeasures.phoneVerification"
                    @change="val => handleSecurityMeasureChange('phoneVerification', val)"
                  >
                    手机验证
                  </el-checkbox>
                  <span class="measure-desc">验证手机以提高安全性</span>
                </div>

                <div class="measure-item">
                  <el-checkbox
                    v-model="securityMeasures.loginAlert"
                    @change="val => handleSecurityMeasureChange('loginAlert', val)"
                  >
                    登录提醒
                  </el-checkbox>
                  <span class="measure-desc">异常登录时收到提醒</span>
                </div>
              </div>
            </el-card>
          </div>
        </div>

        <!-- 活动记录 -->
        <div v-if="activeTab === 'activity'" class="profile-section">
          <div class="section-header">
            <h2>活动记录</h2>
            <p>查看您的账户活动历史</p>
          </div>

          <div class="activity-content">
            <el-card class="activity-card">
              <template #header>
                <div class="card-header">
                  <span>最近活动</span>
                </div>
              </template>

              <!-- 筛选条件 -->
              <div class="activity-filters">
                <el-form :model="activityFilters" inline class="filters-form">
                  <el-form-item label="时间范围">
                    <el-date-picker
                      v-model="activityFilters.timeRange"
                      type="daterange"
                      range-separator="至"
                      start-placeholder="开始日期"
                      end-placeholder="结束日期"
                      size="small"
                      popper-append-to-body
                    />
                  </el-form-item>

                  <el-form-item label="活动类型">
                    <el-select
                      v-model="activityFilters.type"
                      placeholder="请选择类型"
                      size="small"
                      popper-append-to-body
                    >
                      <el-option
                        v-for="type in activityTypes"
                        :key="type.value"
                        :label="type.label"
                        :value="type.value"
                      />
                    </el-select>
                  </el-form-item>

                  <el-form-item label="关键词">
                    <el-input
                      v-model="activityFilters.keyword"
                      placeholder="请输入关键词"
                      size="small"
                    />
                  </el-form-item>

                  <el-form-item>
                    <el-button
                      type="primary"
                      size="small"
                      :loading="loading.loadActivities"
                      @click="applyActivityFilters"
                    >
                      应用筛选
                    </el-button>
                    <el-button size="small" @click="resetActivityFilters">重置</el-button>
                  </el-form-item>
                </el-form>
              </div>

              <div class="activity-list">
                <div v-for="activity in recentActivities" :key="activity.id" class="activity-item">
                  <div class="activity-icon" :class="activity.type">
                    <el-icon v-if="activity.type === 'login'">
                      <SwitchButton />
                    </el-icon>
                    <el-icon v-else-if="activity.type === 'update'">
                      <Edit />
                    </el-icon>
                    <el-icon v-else-if="activity.type === 'create'">
                      <Plus />
                    </el-icon>
                    <el-icon v-else>
                      <Operation />
                    </el-icon>
                  </div>
                  <div class="activity-info">
                    <span class="activity-action">{{ activity.action }}</span>
                    <span class="activity-time">{{ activity.time }}</span>
                  </div>
                  <div class="activity-details">{{ activity.details }}</div>
                </div>
              </div>

              <div class="activity-pagination">
                <el-pagination
                  layout="total, prev, pager, next, jumper"
                  :total="100"
                  :page-size="10"
                  :current-page="currentPage"
                  :loading="loading.loadActivities"
                  @current-change="handlePageChange"
                />
              </div>
            </el-card>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/**
 * 个人中心页面组件
 * 功能：管理用户的个人信息、账户设置、偏好配置、安全设置和活动记录
 */
import { ref, computed, onMounted } from 'vue'
import {
  User,
  Setting,
  Sunny,
  Lock,
  Timer,
  Upload,
  SwitchButton,
  Edit,
  Plus,
  Operation
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import type { CheckboxValueType } from 'element-plus'
import { useUserStore } from '@/stores/modules/user'
import { useStyleStore } from '@/stores/modules/style'
import { userApi } from '@/api/system/user'

/**
 * 组合式函数：处理表单提交和加载状态
 * @returns {Object} 包含loading状态和withLoading方法
 */
function useFormHandler() {
  const loading = ref(false)

  /**
   * 带加载状态的函数执行
   * @param {Function} fn 要执行的函数
   */
  const withLoading = async (fn: () => Promise<void>) => {
    loading.value = true
    try {
      await fn()
    } finally {
      loading.value = false
    }
  }

  return {
    loading,
    withLoading
  }
}

/**
 * 组合式函数：处理模拟API调用
 * @returns {Object} 包含simulateApiCall方法
 */
function useApiSimulator() {
  /**
   * 模拟API调用
   * @param {any} data 要发送的数据
   * @param {number} delay 延迟时间（毫秒）
   * @returns {Promise<any>} 返回模拟的API响应
   */
  const simulateApiCall = async (data: any, delay: number = 1000): Promise<any> => {
    return new Promise(resolve => {
      setTimeout(() => {
        console.log('API调用:', data)
        resolve(data)
      }, delay)
    })
  }

  return {
    simulateApiCall
  }
}

/**
 * 组合式函数：处理消息提示
 * @returns {Object} 包含success、error、warning、info方法
 */
function useMessage() {
  /**
   * 成功消息
   * @param {string} message 消息内容
   */
  const success = (message: string) => {
    ElMessage.success(message)
  }

  /**
   * 错误消息
   * @param {string} message 消息内容
   */
  const error = (message: string) => {
    ElMessage.error(message)
  }

  /**
   * 警告消息
   * @param {string} message 消息内容
   */
  const warning = (message: string) => {
    ElMessage.warning(message)
  }

  /**
   * 信息消息
   * @param {string} message 消息内容
   */
  const info = (message: string) => {
    ElMessage.info(message)
  }

  return {
    success,
    error,
    warning,
    info
  }
}

// 使用组合式函数
const message = useMessage()
const { simulateApiCall } = useApiSimulator()

// 响应式数据
const activeTab = ref('info') // 当前激活的标签页
const currentPage = ref(1) // 当前页码

// 加载状态
const loading = ref({
  saveUserInfo: false, // 保存用户信息加载状态
  changePassword: false, // 修改密码加载状态
  uploadAvatar: false, // 上传头像加载状态
  loadActivities: false // 加载活动记录加载状态
})

// 表单引用
const userInfoFormRef = ref() // 用户信息表单引用
const passwordFormRef = ref() // 密码表单引用

// 文件输入引用
const avatarInputRef = ref() // 头像上传文件输入引用

// 头像URL
const avatarUrl = ref('') // 头像预览URL

// 用户信息
const userInfo = ref({
  userId: 0,
  username: '',
  nickname: '',
  email: '',
  phone: '',
  avatar: '',
  roles: [],
  permissions: [],
  createTime: '',
  lastLoginTime: '',
  department: '',
  position: '',
  bio: ''
})

// 密码表单
const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

// 登录设置
const loginSettings = ref({
  twoFactorAuth: false
})

// 界面设置
const interfaceSettings = ref({
  defaultHome: 'dashboard',
  language: 'zh-CN',
  timezone: 'Asia/Shanghai'
})

// 通知设置
const notificationSettings = ref({
  systemNotifications: true,
  emailNotifications: true,
  siteNotifications: true,
  activityNotifications: true
})

// 加载状态
const preferenceLoading = ref(false)

// 安全措施
const securityMeasures = ref({
  twoFactorAuth: false,
  emailVerification: true,
  phoneVerification: true,
  loginAlert: true
})

// 计算安全等级
const securityLevel = computed(() => {
  let level = 0
  const measures = securityMeasures.value

  // 每项安全措施25分
  if (measures.twoFactorAuth) level += 25
  if (measures.emailVerification) level += 25
  if (measures.phoneVerification) level += 25
  if (measures.loginAlert) level += 25

  return level
})

// 活动筛选条件
const activityFilters = ref({
  timeRange: [], // 时间范围
  type: '', // 活动类型
  keyword: '' // 关键词
})

// 活动类型选项
const activityTypes = ref([
  { label: '全部', value: '' },
  { label: '登录', value: 'login' },
  { label: '更新', value: 'update' },
  { label: '创建', value: 'create' },
  { label: '操作', value: 'operation' }
])

// 最近活动
const recentActivities = ref([
  {
    id: 1,
    type: 'login',
    action: '登录系统',
    time: '2024-01-15 10:30',
    details: '从 IP 192.168.1.1 登录，设备：Chrome on Windows'
  },
  {
    id: 2,
    type: 'update',
    action: '更新个人信息',
    time: '2024-01-14 16:45',
    details: '修改了邮箱地址'
  },
  {
    id: 3,
    type: 'create',
    action: '创建内容',
    time: '2024-01-13 09:20',
    details: '创建了新的文章'
  },
  {
    id: 4,
    type: 'update',
    action: '修改密码',
    time: '2024-01-10 14:15',
    details: '更新了账户密码'
  }
])

// 表单验证规则
import type { FormRules } from 'element-plus'

const userInfoRules = ref<FormRules>({
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符之间', trigger: 'blur' }
  ],
  nickname: [
    { required: true, message: '请输入昵称', trigger: 'blur' },
    { max: 50, message: '昵称长度不能超过 50 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入手机号', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ],
  department: [{ required: true, message: '请选择部门', trigger: 'change' }],
  position: [
    { required: true, message: '请输入职位', trigger: 'blur' },
    { max: 50, message: '职位长度不能超过 50 个字符', trigger: 'blur' }
  ],
  bio: [{ max: 200, message: '个人简介长度不能超过 200 个字符', trigger: 'blur' }]
})

const passwordFormRules = ref<FormRules>({
  currentPassword: [{ required: true, message: '请输入当前密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请输入新密码', trigger: 'blur' },
    { min: 6, message: '新密码长度不能少于 6 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    {
      validator: (rule: any, value: string, callback: any) => {
        if (value !== passwordForm.value.newPassword) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ]
})

// 计算属性
const getSecurityColor = computed(() => {
  if (securityLevel.value >= 80) return '#67C23A'
  if (securityLevel.value >= 60) return '#E6A23C'
  return '#F56C6C'
})

const getSecurityDesc = computed(() => {
  if (securityLevel.value >= 80) return '安全等级：高'
  if (securityLevel.value >= 60) return '安全等级：中'
  return '安全等级：低'
})

// 方法
/**
 * 处理菜单选择
 * @param {string} key 选中的菜单键
 */
function handleMenuSelect(key: string) {
  activeTab.value = key
}

/**
 * 重置用户信息
 */
function resetUserInfo() {
  // 重置用户信息的逻辑
  userInfo.value = {
    userId: 1,
    username: 'admin',
    nickname: '管理员',
    email: 'admin@example.com',
    phone: '13800138000',
    avatar: '',
    roles: [],
    permissions: [],
    createTime: '',
    lastLoginTime: '',
    department: '',
    position: '',
    bio: ''
  }
  userInfoFormRef.value.resetFields()
  message.info('表单已重置')
}

/**
 * 查看登录历史
 */
function viewLoginHistory() {
  // 查看登录历史的逻辑
  console.log('查看登录历史')
  message.info('登录历史功能开发中')
}

/**
 * 管理登录设备
 */
function manageDevices() {
  // 管理登录设备的逻辑
  console.log('管理登录设备')
  message.info('设备管理功能开发中')
}

/**
 * 处理页码变更
 * @param {number} page 新的页码
 */
function handlePageChange(page: number) {
  loading.value.loadActivities = true
  currentPage.value = page
  // 模拟加载活动记录
  simulateApiCall({ page }, 500).then(() => {
    console.log('加载第', page, '页活动记录')
    loading.value.loadActivities = false
    // 这里可以调用 API 加载对应页面的活动记录
  })
}

// 头像上传相关方法
/**
 * 触发头像上传
 */
function triggerAvatarUpload() {
  avatarInputRef.value.click()
}

/**
 * 处理头像文件变更
 * @param {Event} event 文件变更事件
 */
function handleAvatarChange(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files && input.files[0]) {
    const file = input.files[0]

    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      message.error('请选择图片文件')
      return
    }

    // 验证文件大小
    if (file.size > 2 * 1024 * 1024) {
      message.error('图片大小不能超过 2MB')
      return
    }

    // 上传头像
    uploadAvatar(file)
  }
}

/**
 * 上传头像
 * @param {File} file 头像文件
 */
function uploadAvatar(file: File) {
  loading.value.uploadAvatar = true

  // 模拟文件上传
  simulateApiCall({ file }, 1500).then(() => {
    // 创建文件读取器来显示预览
    const reader = new FileReader()
    reader.onload = e => {
      avatarUrl.value = e.target?.result as string
      message.success('头像上传成功')
      loading.value.uploadAvatar = false
    }
    reader.readAsDataURL(file)

    console.log('上传头像:', file)
    // 这里可以调用 API 上传头像
  })
}

/**
 * 安全措施变更处理
 * @param {string} key 安全措施键名
 * @param {CheckboxValueType} value 新的状态值
 */
function handleSecurityMeasureChange(key: string, value: CheckboxValueType) {
  const booleanValue = typeof value === 'boolean' ? value : value === 'true'
  securityMeasures.value[key] = booleanValue

  if (booleanValue) {
    message.success('安全措施已开启')
  } else {
    message.warning('安全措施已关闭')
  }

  console.log('安全措施变更:', key, booleanValue)
  // 这里可以调用 API 更新安全措施
}

// 活动记录筛选方法
/**
 * 应用活动记录筛选条件
 */
function applyActivityFilters() {
  loading.value.loadActivities = true

  // 模拟筛选操作
  simulateApiCall(activityFilters.value, 500).then(() => {
    console.log('应用筛选条件:', activityFilters.value)
    message.success('筛选条件已应用')
    loading.value.loadActivities = false
    // 这里可以调用 API 加载筛选后的活动记录
  })
}

/**
 * 重置活动记录筛选条件
 */
function resetActivityFilters() {
  activityFilters.value = {
    timeRange: [],
    type: '',
    keyword: ''
  }

  // 重新加载活动记录
  applyActivityFilters()
}

/**
 * 保存偏好配置
 */
function savePreferences() {
  preferenceLoading.value = true
  // 模拟 API 调用
  simulateApiCall({
    interfaceSettings: interfaceSettings.value,
    notificationSettings: notificationSettings.value
  }).then(() => {
    message.success('偏好配置已保存')
    preferenceLoading.value = false
    // 这里可以调用 API 保存偏好配置
  })
}

/**
 * 保存登录设置
 */
function saveLoginSettings() {
  preferenceLoading.value = true
  // 模拟 API 调用
  simulateApiCall(loginSettings.value).then(() => {
    message.success('登录设置已保存')
    preferenceLoading.value = false
    // 这里可以调用 API 保存登录设置
  })
}

/**
 * 切换登录保护
 * @param {boolean} value 新的状态值
 */
function toggleTwoFactorAuth(value: boolean) {
  loginSettings.value.twoFactorAuth = value
  if (value) {
    message.info('请按照提示完成两步验证设置')
  }
}

// 生命周期
/**
 * 组件挂载时执行
 */
onMounted(async () => {
  // 初始化数据
  console.log('个人中心页面挂载')
  await fetchUserInfo()
})

/**
 * 获取用户信息
 */
async function fetchUserInfo() {
  try {
    const response = await userApi.getUserInfo()
    if (response.code === 200) {
      userInfo.value = {
        ...response.data,
        department: '',
        position: '',
        bio: ''
      }
      avatarUrl.value = response.data.avatar || ''
    } else {
      message.error('获取用户信息失败')
    }
  } catch (error: any) {
    console.error('获取用户信息失败:', error)
    message.error(error.message || '获取用户信息失败')
  }
}

/**
 * 保存用户信息
 */
async function saveUserInfo() {
  userInfoFormRef.value.validate((valid: boolean) => {
    if (valid) {
      loading.value.saveUserInfo = true
      // 调用 API 保存用户信息
      userApi
        .update(userInfo.value.userId.toString(), {
          nickname: userInfo.value.nickname,
          email: userInfo.value.email,
          phone: userInfo.value.phone,
          avatar: userInfo.value.avatar
        })
        .then(response => {
          if (response.code === 200) {
            message.success('保存成功')
          } else {
            message.error(response.message || '保存失败')
          }
          loading.value.saveUserInfo = false
        })
        .catch(error => {
          console.error('保存用户信息失败:', error)
          message.error('保存失败，请稍后重试')
          loading.value.saveUserInfo = false
        })
    } else {
      message.error('请检查表单信息')
      return false
    }
  })
}

/**
 * 修改密码
 */
async function changePassword() {
  passwordFormRef.value.validate((valid: boolean) => {
    if (valid) {
      loading.value.changePassword = true
      // 调用 API 修改密码
      userApi
        .changePassword({
          oldPassword: passwordForm.value.currentPassword,
          newPassword: passwordForm.value.newPassword
        })
        .then(response => {
          if (response.code === 200) {
            message.success('密码修改成功')
            // 重置表单
            passwordForm.value = {
              currentPassword: '',
              newPassword: '',
              confirmPassword: ''
            }
            passwordFormRef.value.resetFields()
          } else {
            message.error(response.message || '密码修改失败')
          }
          loading.value.changePassword = false
        })
        .catch(error => {
          console.error('修改密码失败:', error)
          message.error('密码修改失败，请稍后重试')
          loading.value.changePassword = false
        })
    } else {
      message.error('请检查表单信息')
      return false
    }
  })
}
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.profile-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
}

.profile-header {
  padding: 32px 24px;
  background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
  color: #fff;

  h1 {
    margin: 0 0 8px 0;
    font-size: $font-size-3xl;
    font-weight: $font-weight-bold;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  p {
    margin: 0;
    font-size: $font-size-base;
    opacity: 0.9;
  }
}

.profile-content {
  display: flex;
  padding: 24px;
  gap: 24px;
  max-width: 1400px;
  margin: 0 auto;

  @media (max-width: $breakpoint-lg) {
    flex-direction: column;
  }
}

.profile-sidebar {
  flex: 0 0 240px;

  @media (max-width: $breakpoint-lg) {
    flex: 1;
  }
}

.profile-menu {
  background-color: $bg-color;
  border-radius: $border-radius-lg;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }

  :deep(.el-menu-item) {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 16px 20px;
    margin: 0;
    border-bottom: 1px solid $border-color-light;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;

    &:last-child {
      border-bottom: none;
    }

    &:hover {
      background-color: $bg-hover;
      transform: translateX(5px);
    }

    &.is-active {
      background-color: rgba($primary-color, 0.1);
      color: $primary-color;

      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 0;
        bottom: 0;
        width: 4px;
        background: linear-gradient(180deg, $primary-color, $primary-dark);
      }

      .el-icon {
        color: $primary-color;
      }
    }

    .el-icon {
      font-size: 18px;
      color: $text-color-secondary;
      transition: all 0.3s ease;
    }
  }
}

.profile-main {
  flex: 1;
  min-width: 0;
}

.profile-section {
  background-color: $bg-color;
  border-radius: $border-radius-lg;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
  }
}

.section-header {
  padding: 24px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-bottom: 1px solid $border-color-light;

  h2 {
    margin: 0 0 4px 0;
    font-size: $font-size-xl;
    font-weight: $font-weight-semibold;
    color: $text-color-primary;
  }

  p {
    margin: 0;
    font-size: $font-size-sm;
    color: $text-color-secondary;
  }
}

/* 基本信息样式 */
.info-content {
  padding: 32px;
}

.info-avatar {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 32px;

  .avatar-large {
    background: linear-gradient(135deg, $primary-color, $primary-dark);
    color: #fff;
    box-shadow: 0 8px 24px rgba(39, 169, 226, 0.3);
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.05);
      box-shadow: 0 12px 32px rgba(39, 169, 226, 0.4);
    }
  }
}

.avatar-upload-btn {
  height: 36px;
  line-height: 34px;
  border-radius: $border-radius-base;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
  }
}

.avatar-input {
  display: none;
}

.info-form {
  max-width: 600px;

  .el-form-item {
    margin-bottom: 20px;

    .el-input,
    .el-select {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
      }

      &.is-focus {
        box-shadow: 0 0 0 3px rgba(39, 169, 226, 0.3);
      }
    }
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &--primary {
      background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
      border: none;

      &:hover {
        box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
      }
    }
  }
}

/* 账户设置样式 */
.account-content {
  padding: 24px;

  .account-card {
    margin-bottom: 24px;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
    }
  }
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);

  span {
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-color-primary;
  }
}

.password-form {
  max-width: 500px;
  padding: 24px;

  .el-form-item {
    margin-bottom: 20px;

    .el-input {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
      }
    }
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }
}

.login-settings {
  padding: 24px;

  .el-form-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 20px;
    padding: 12px;
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      background-color: $bg-hover;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  .switch-desc {
    font-size: $font-size-sm;
    color: $text-color-secondary;
    margin-left: 16px;
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
}

/* 偏好配置样式 */
.preference-content {
  padding: 24px;

  .preference-card {
    margin-bottom: 24px;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
    }
  }
}

.preference-actions {
  margin-top: 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 24px;
  border-top: 1px solid $border-color-light;

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }

    &--primary {
      background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
      border: none;

      &:hover {
        box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
      }
    }
  }
}

.interface-settings,
.notification-settings {
  max-width: 500px;
  padding: 24px;

  .el-form-item {
    margin-bottom: 20px;

    .el-select {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
      }
    }
  }
}

/* 安全设置样式 */
.security-content {
  padding: 24px;

  .security-card {
    margin-bottom: 24px;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;

    &:hover {
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.12);
    }
  }
}

.security-level {
  padding: 24px;

  .level-indicator {
    margin-bottom: 16px;

    .el-progress {
      .el-progress__bar {
        border-radius: 10px;

        .el-progress__inner {
          border-radius: 10px;
          box-shadow: 0 0 10px rgba(39, 169, 226, 0.5);
        }
      }
    }
  }

  .level-desc {
    p {
      margin: 0;
      font-size: $font-size-base;
      color: $text-color-secondary;
      font-weight: $font-weight-medium;
    }
  }
}

.security-measures {
  padding: 24px;

  .measure-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 16px;
    padding: 12px;
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      background-color: $bg-hover;
    }

    &:last-child {
      margin-bottom: 0;
    }
  }

  .measure-desc {
    font-size: $font-size-sm;
    color: $text-color-secondary;
    margin-left: 16px;
  }
}

/* 活动记录样式 */
.activity-content {
  padding: 24px;
}

.activity-filters {
  margin-bottom: 24px;
  padding: 20px;
  background-color: $bg-color;
  border-radius: $border-radius-lg;
  border: 1px solid $border-color-light;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);

  .filters-form {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: end;
  }

  .el-form-item {
    margin-bottom: 0;

    .el-input,
    .el-select,
    .el-date-picker {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
      }
    }
  }

  .el-button {
    border-radius: $border-radius-base;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    }
  }
}

.activity-list {
  margin-bottom: 24px;
}

.activity-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 20px;
  border-bottom: 1px solid $border-color-light;
  transition: all 0.3s ease;
  border-radius: $border-radius-base;
  margin-bottom: 8px;

  &:last-child {
    border-bottom: none;
    margin-bottom: 0;
  }

  &:hover {
    background-color: $bg-hover;
    transform: translateX(5px);
  }
}

.activity-icon {
  flex: 0 0 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-size: 18px;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.1);
  }

  &.login {
    background-color: rgba($success, 0.1);
    color: $success;
    box-shadow: 0 0 10px rgba(103, 194, 58, 0.3);
  }

  &.update {
    background-color: rgba($warning, 0.1);
    color: $warning;
    box-shadow: 0 0 10px rgba(230, 162, 60, 0.3);
  }

  &.create {
    background-color: rgba($primary-color, 0.1);
    color: $primary-color;
    box-shadow: 0 0 10px rgba(39, 169, 226, 0.3);
  }

  &.default {
    background-color: rgba($info, 0.1);
    color: $info;
    box-shadow: 0 0 10px rgba(144, 147, 153, 0.3);
  }
}

.activity-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.activity-action {
  font-size: $font-size-base;
  font-weight: $font-weight-medium;
  color: $text-color-primary;
}

.activity-time {
  font-size: $font-size-sm;
  color: $text-color-secondary;
}

.activity-details {
  flex: 1;
  font-size: $font-size-sm;
  color: $text-color-secondary;
  margin-top: 4px;
  line-height: 1.5;
}

.activity-pagination {
  display: flex;
  justify-content: center;
  margin-top: 24px;

  .el-pagination {
    .el-pager li {
      border-radius: $border-radius-sm;
      transition: all 0.3s ease;

      &.is-active {
        background: linear-gradient(135deg, $primary-color 0%, $primary-dark 100%);
        border-color: $primary-color;
      }

      &:hover:not(.is-active) {
        color: $primary-color;
        transform: translateY(-1px);
      }
    }
  }
}

/* 响应式设计 */
@media (max-width: $breakpoint-lg) {
  .profile-content {
    flex-direction: column;
  }

  .profile-sidebar {
    flex: 1;
  }
}

@media (max-width: $breakpoint-md) {
  .profile-header {
    padding: 24px 16px;
  }

  .profile-content {
    padding: 16px;
    gap: 16px;
  }

  .profile-sidebar {
    flex: 1;
  }

  .info-content,
  .account-content,
  .preference-content,
  .security-content,
  .activity-content {
    padding: 16px;
  }

  .info-avatar {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .info-form,
  .password-form,
  .interface-settings,
  .notification-settings {
    max-width: 100%;
  }

  /* 活动筛选响应式 */
  .activity-filters {
    .filters-form {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }

    .el-form-item {
      margin-bottom: 0;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .profile-header {
    h1 {
      font-size: $font-size-2xl;
    }
  }

  .profile-sidebar {
    flex: 1;
  }

  .profile-menu {
    :deep(.el-menu-item) {
      padding: 12px 16px;

      .el-icon {
        font-size: $font-size-base;
      }
    }
  }

  /* 活动项目响应式 */
  .activity-item {
    flex-direction: column;
    gap: 12px;
    padding: 16px;
  }

  .activity-icon {
    flex: 0 0 36px;
    height: 36px;
    font-size: 16px;
  }

  /* 分页响应式 */
  .activity-pagination {
    .el-pagination {
      --el-pagination-height: 28px;
      font-size: 12px;
    }
  }

  /* 卡片响应式 */
  .account-card,
  .preference-card,
  .security-card,
  .activity-card {
    margin-bottom: 16px;
  }
}
</style>
