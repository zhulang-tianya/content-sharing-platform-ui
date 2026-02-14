<template>
  <div class="settings-view">
    <div class="page-header">
      <h2 class="page-title">系统设置</h2>
      <div class="page-actions">
        <el-button type="primary" @click="handleSubmit">
          <el-icon><Check /></el-icon>
          保存设置
        </el-button>
        <el-button @click="handleReset">
          <el-icon><Refresh /></el-icon>
          重置
        </el-button>
      </div>
    </div>

    <div class="settings-tabs">
      <el-card shadow="hover">
        <el-tabs v-model="activeTab">
          <el-tab-pane label="基本设置" name="basic">
            <el-form :model="settingsForm" label-width="120px" class="settings-form">
              <el-form-item label="系统名称">
                <el-input
                  v-model="settingsForm.systemName"
                  placeholder="请输入系统名称"
                  style="width: 400px"
                />
              </el-form-item>
              <el-form-item label="系统标题">
                <el-input
                  v-model="settingsForm.systemTitle"
                  placeholder="请输入系统标题"
                  style="width: 400px"
                />
              </el-form-item>
              <el-form-item label="系统描述">
                <el-input
                  v-model="settingsForm.systemDescription"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入系统描述"
                  style="width: 400px"
                />
              </el-form-item>
              <el-form-item label="系统状态">
                <el-switch v-model="settingsForm.systemStatus" />
              </el-form-item>
              <el-form-item label="维护模式">
                <el-switch v-model="settingsForm.maintenanceMode" />
              </el-form-item>
              <el-form-item v-if="settingsForm.maintenanceMode" label="维护提示">
                <el-input
                  v-model="settingsForm.maintenanceMessage"
                  type="textarea"
                  :rows="3"
                  placeholder="请输入维护提示信息"
                  style="width: 400px"
                />
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="安全设置" name="security">
            <el-form :model="securitySettings" label-width="120px" class="settings-form">
              <el-form-item label="登录失败限制">
                <el-switch v-model="securitySettings.loginFailureLimit" />
              </el-form-item>
              <el-form-item v-if="securitySettings.loginFailureLimit" label="最大失败次数">
                <el-input-number v-model="securitySettings.maxFailureCount" :min="1" :max="10" />
              </el-form-item>
              <el-form-item v-if="securitySettings.loginFailureLimit" label="账号锁定时间">
                <el-input-number v-model="securitySettings.lockTime" :min="1" :max="24" />
                <span class="unit">小时</span>
              </el-form-item>
              <el-form-item label="密码强度要求">
                <el-select v-model="securitySettings.passwordStrength" placeholder="请选择密码强度">
                  <el-option label="弱" value="weak" />
                  <el-option label="中" value="medium" />
                  <el-option label="强" value="strong" />
                </el-select>
              </el-form-item>
              <el-form-item label="开启验证码">
                <el-switch v-model="securitySettings.captchaEnabled" />
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="邮件设置" name="email">
            <el-form :model="emailSettings" label-width="120px" class="settings-form">
              <el-form-item label="启用邮件服务">
                <el-switch v-model="emailSettings.enabled" />
              </el-form-item>
              <el-form-item v-if="emailSettings.enabled" label="SMTP服务器">
                <el-input
                  v-model="emailSettings.smtpHost"
                  placeholder="请输入SMTP服务器地址"
                  style="width: 400px"
                />
              </el-form-item>
              <el-form-item v-if="emailSettings.enabled" label="SMTP端口">
                <el-input-number v-model="emailSettings.smtpPort" :min="1" :max="65535" />
              </el-form-item>
              <el-form-item v-if="emailSettings.enabled" label="发件人邮箱">
                <el-input
                  v-model="emailSettings.fromEmail"
                  placeholder="请输入发件人邮箱"
                  style="width: 400px"
                />
              </el-form-item>
            </el-form>
          </el-tab-pane>

          <el-tab-pane label="缓存设置" name="cache">
            <el-form :model="cacheSettings" label-width="120px" class="settings-form">
              <el-form-item label="缓存类型">
                <el-select v-model="cacheSettings.cacheType" placeholder="请选择缓存类型">
                  <el-option label="内存缓存" value="memory" />
                  <el-option label="Redis" value="redis" />
                </el-select>
              </el-form-item>
              <el-form-item label="缓存有效期">
                <el-input-number v-model="cacheSettings.cacheExpire" :min="1" :max="86400" />
                <span class="unit">秒</span>
              </el-form-item>
              <el-form-item>
                <el-button type="primary" @click="handleClearCache">清除缓存</el-button>
              </el-form-item>
            </el-form>
          </el-tab-pane>
        </el-tabs>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Check, Refresh } from '@element-plus/icons-vue'

const activeTab = ref('basic')

const settingsForm = reactive({
  systemName: '企业级管理系统',
  systemTitle: '企业级管理系统',
  systemDescription: '基于Vue 3 + Element Plus的企业级管理系统',
  systemStatus: true,
  maintenanceMode: false,
  maintenanceMessage: '系统维护中，请稍后访问'
})

const securitySettings = reactive({
  loginFailureLimit: true,
  maxFailureCount: 5,
  lockTime: 1,
  passwordStrength: 'medium',
  passwordExpireDays: 90,
  captchaEnabled: true,
  captchaType: 'image'
})

const emailSettings = reactive({
  enabled: false,
  smtpHost: '',
  smtpPort: 25,
  smtpUsername: '',
  smtpPassword: '',
  fromEmail: '',
  fromName: ''
})

const cacheSettings = reactive({
  cacheType: 'memory',
  cacheExpire: 3600,
  redis: {
    host: 'localhost',
    port: 6379,
    password: '',
    database: 0
  }
})

const handleSubmit = () => {
  console.log('提交设置:', {
    basic: settingsForm,
    security: securitySettings,
    email: emailSettings,
    cache: cacheSettings
  })
  ElMessage.success('保存成功')
}

const handleReset = () => {
  ElMessage.info('已重置')
}

const handleClearCache = () => {
  ElMessage.success('缓存已清除')
}
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.settings-view {
  padding: 20px;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;

    .page-title {
      font-size: 24px;
      font-weight: 600;
      color: $text-color-primary;
      margin: 0;
    }

    .page-actions {
      display: flex;
      gap: 12px;
    }
  }

  .settings-form {
    margin-top: 20px;

    .unit {
      margin-left: 8px;
      color: $text-color-secondary;
      font-size: 13px;
    }
  }
}
</style>
