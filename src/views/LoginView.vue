<template>
  <div class="login-container">
    <div class="login-left">
      <div class="brand-section">
        <div class="brand-logo">
          <div class="logo-icon">
            <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="currentColor" />
              <path
                d="M12 20L18 26L28 14"
                stroke="white"
                stroke-width="3"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
          <h1 class="brand-name">EnterpriseOS</h1>
        </div>
        <p class="brand-tagline">现代化企业级管理解决方案</p>

        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon :size="20"><Lock /></el-icon>
            </div>
            <div class="feature-text">
              <h4>安全可靠</h4>
              <p>企业级安全防护</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon :size="20"><Cpu /></el-icon>
            </div>
            <div class="feature-text">
              <h4>高效便捷</h4>
              <p>智能化工作流程</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon :size="20"><DataLine /></el-icon>
            </div>
            <div class="feature-text">
              <h4>数据洞察</h4>
              <p>实时数据分析</p>
            </div>
          </div>
          <div class="feature-item">
            <div class="feature-icon">
              <el-icon :size="20"><Connection /></el-icon>
            </div>
            <div class="feature-text">
              <h4>协同办公</h4>
              <p>无缝团队协作</p>
            </div>
          </div>
        </div>
      </div>

      <div class="decoration-elements">
        <div class="floating-card card-1">
          <el-icon :size="24"><TrendCharts /></el-icon>
          <span>+128%</span>
        </div>
        <div class="floating-card card-2">
          <el-icon :size="24"><UserFilled /></el-icon>
          <span>2,847</span>
        </div>
        <div class="floating-card card-3">
          <el-icon :size="24"><DocumentChecked /></el-icon>
          <span>99.9%</span>
        </div>
      </div>
    </div>

    <div class="login-right">
      <div class="login-form-wrapper">
        <div class="form-header">
          <h2 class="form-title">欢迎回来</h2>
          <p class="form-subtitle">请登录您的账户以继续</p>
        </div>

        <el-form ref="formRef" :model="formData" :rules="formRules" class="login-form" size="large">
          <el-form-item prop="username">
            <el-input
              v-model="formData.username"
              placeholder="请输入用户名"
              :prefix-icon="User"
              clearable
            />
          </el-form-item>

          <el-form-item prop="password">
            <el-input
              v-model="formData.password"
              type="password"
              placeholder="请输入密码"
              :prefix-icon="Lock"
              show-password
              @keyup.enter="handleLogin"
            />
          </el-form-item>

          <div class="form-options">
            <el-checkbox v-model="formData.rememberMe">记住登录状态</el-checkbox>
            <el-button link type="primary" class="forgot-btn">忘记密码？</el-button>
          </div>

          <el-form-item>
            <el-button type="primary" class="login-btn" :loading="loading" @click="handleLogin">
              <span v-if="!loading">登 录</span>
              <span v-else>登录中...</span>
            </el-button>
          </el-form-item>
        </el-form>

        <div class="divider">
          <span>其他登录方式</span>
        </div>

        <div class="social-login">
          <el-button class="social-btn" circle>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"
              />
            </svg>
          </el-button>
          <el-button class="social-btn" circle>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path
                d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"
              />
            </svg>
          </el-button>
          <el-button class="social-btn" circle>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path
                d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
              />
            </svg>
          </el-button>
        </div>

        <div class="register-link">
          <span>还没有账户？</span>
          <el-button link type="primary" @click="goToRegister">立即注册</el-button>
        </div>
      </div>

      <div class="footer-info">
        <p>© 2024 EnterpriseOS. All rights reserved.</p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import {
  User,
  Lock,
  Cpu,
  DataLine,
  Connection,
  TrendCharts,
  UserFilled,
  DocumentChecked
} from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { useUserStore } from '@/stores/modules/user'
import { userApi } from '@/api/system/user'

const router = useRouter()
const route = useRoute()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const formData = reactive({
  username: '',
  password: '',
  rememberMe: false
})

const formRules: FormRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度为 3-20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度为 6-20 个字符', trigger: 'blur' }
  ]
}

async function handleLogin() {
  const valid = await formRef.value?.validate()
  if (!valid) return

  loading.value = true
  try {
    const response = await userApi.login({
      username: formData.username,
      password: formData.password
    })

    if (response.code === 200) {
      userStore.setTokenAction(response.data)
      await userStore.fetchUserInfo()
      ElMessage.success('登录成功！')

      const redirect = (route.query.redirect as string) || '/admin/dashboard'
      router.push(redirect)
    } else {
      ElMessage.error(response.message || '登录失败，请检查账号和密码')
    }
  } catch (error: any) {
    console.error('登录失败:', error)
    ElMessage.error(error.message || '登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}

function goToRegister() {
  router.push('/register')
}
</script>

<style scoped lang="scss">
.login-container {
  display: flex;
  min-height: 100vh;
  background: #f8fafc;
  font-family:
    'Inter',
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    sans-serif;
}

.login-left {
  flex: 1;
  background: linear-gradient(135deg, #1e3a5f 0%, #0d1b2a 100%);
  padding: 60px;
  display: flex;
  flex-direction: column;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: -50%;
    right: -50%;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle, rgba(64, 158, 255, 0.15) 0%, transparent 70%);
    pointer-events: none;
  }

  .brand-section {
    position: relative;
    z-index: 1;
  }

  .brand-logo {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-bottom: 16px;

    .logo-icon {
      width: 48px;
      height: 48px;
      color: #409eff;
    }

    .brand-name {
      font-size: 28px;
      font-weight: 700;
      color: #fff;
      margin: 0;
      letter-spacing: -0.5px;
    }
  }

  .brand-tagline {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    margin: 0 0 60px 0;
  }

  .features-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    max-width: 480px;
  }

  .feature-item {
    display: flex;
    align-items: flex-start;
    gap: 16px;
    padding: 20px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    border: 1px solid rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(10px);
    transition: all 0.3s ease;

    &:hover {
      background: rgba(255, 255, 255, 0.08);
      transform: translateY(-2px);
    }

    .feature-icon {
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(64, 158, 255, 0.2);
      border-radius: 10px;
      color: #409eff;
    }

    .feature-text {
      h4 {
        font-size: 14px;
        font-weight: 600;
        color: #fff;
        margin: 0 0 4px 0;
      }
      p {
        font-size: 12px;
        color: rgba(255, 255, 255, 0.6);
        margin: 0;
      }
    }
  }

  .decoration-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;

    .floating-card {
      position: absolute;
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 14px 20px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border-radius: 12px;
      border: 1px solid rgba(255, 255, 255, 0.15);
      color: #fff;
      font-size: 14px;
      font-weight: 600;
      animation: float 6s ease-in-out infinite;

      &.card-1 {
        top: 20%;
        right: 15%;
        animation-delay: 0s;
      }
      &.card-2 {
        top: 50%;
        right: 8%;
        animation-delay: 2s;
      }
      &.card-3 {
        bottom: 25%;
        right: 20%;
        animation-delay: 4s;
      }
    }
  }
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-15px);
  }
}

.login-right {
  width: 520px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 60px 80px;
  background: #fff;

  .login-form-wrapper {
    width: 100%;
    max-width: 360px;
    margin: 0 auto;
  }

  .form-header {
    text-align: center;
    margin-bottom: 40px;

    .form-title {
      font-size: 28px;
      font-weight: 700;
      color: #1a1a2e;
      margin: 0 0 8px 0;
    }

    .form-subtitle {
      font-size: 14px;
      color: #6b7280;
      margin: 0;
    }
  }

  .login-form {
    .el-input {
      --el-input-border-radius: 10px;

      :deep(.el-input__wrapper) {
        padding: 4px 16px;
        box-shadow: 0 0 0 1px #e5e7eb;
        transition: all 0.3s ease;

        &:hover {
          box-shadow: 0 0 0 1px #409eff;
        }

        &.is-focus {
          box-shadow:
            0 0 0 2px rgba(64, 158, 255, 0.2),
            0 0 0 1px #409eff;
        }
      }
    }

    .form-options {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;

      .forgot-btn {
        font-size: 13px;
      }
    }

    .login-btn {
      width: 100%;
      height: 48px;
      font-size: 16px;
      font-weight: 600;
      border-radius: 10px;
      background: linear-gradient(135deg, #409eff 0%, #3b82f6 100%);
      border: none;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(64, 158, 255, 0.35);
      }
    }
  }

  .divider {
    display: flex;
    align-items: center;
    margin: 32px 0;

    &::before,
    &::after {
      content: '';
      flex: 1;
      height: 1px;
      background: #e5e7eb;
    }

    span {
      padding: 0 16px;
      font-size: 13px;
      color: #9ca3af;
    }
  }

  .social-login {
    display: flex;
    justify-content: center;
    gap: 16px;
    margin-bottom: 32px;

    .social-btn {
      width: 48px;
      height: 48px;
      border-radius: 12px;
      border: 1px solid #e5e7eb;
      color: #6b7280;
      transition: all 0.3s ease;

      &:hover {
        border-color: #409eff;
        color: #409eff;
        transform: translateY(-2px);
      }
    }
  }

  .register-link {
    text-align: center;
    font-size: 14px;
    color: #6b7280;
  }

  .footer-info {
    margin-top: auto;
    padding-top: 40px;
    text-align: center;

    p {
      font-size: 12px;
      color: #9ca3af;
      margin: 0;
    }
  }
}

@media (max-width: 1024px) {
  .login-container {
    .login-left {
      display: none;
    }
    .login-right {
      width: 100%;
      padding: 40px 24px;
    }
  }
}
</style>
