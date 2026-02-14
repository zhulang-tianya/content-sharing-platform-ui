<template>
  <div class="notification-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">通知中心</h2>
      <el-button type="primary" @click="handleMarkAllAsRead">
        <el-icon><Check /></el-icon>
        全部标为已读
      </el-button>
    </div>

    <!-- 通知筛选 -->
    <el-card class="filter-card" shadow="hover">
      <el-form :inline="true" :model="filterForm" class="filter-form">
        <el-form-item label="通知类型">
          <el-select
            v-model="filterForm.type"
            placeholder="请选择通知类型"
            clearable
            popper-append-to-body
          >
            <el-option label="系统通知" value="system" />
            <el-option label="业务通知" value="business" />
            <el-option label="提醒通知" value="reminder" />
          </el-select>
        </el-form-item>
        <el-form-item label="通知状态">
          <el-select
            v-model="filterForm.status"
            placeholder="请选择通知状态"
            clearable
            popper-append-to-body
          >
            <el-option label="未读" value="unread" />
            <el-option label="已读" value="read" />
          </el-select>
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleSearch">
            <el-icon><Search /></el-icon>
            搜索
          </el-button>
          <el-button @click="handleReset">
            <el-icon><RefreshRight /></el-icon>
            重置
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>

    <!-- 通知列表 -->
    <el-card class="notification-card" shadow="hover">
      <el-table :data="notificationList" style="width: 100%" :row-class-name="tableRowClassName">
        <el-table-column type="selection" width="55" />
        <el-table-column label="通知类型" width="120">
          <template #default="scope">
            <el-tag :type="getNotificationTypeTag(scope.row.type)">
              {{ getNotificationTypeName(scope.row.type) }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="通知内容" min-width="400">
          <template #default="scope">
            <div class="notification-content">
              <h4 class="notification-title">{{ scope.row.title }}</h4>
              <p class="notification-desc">{{ scope.row.description }}</p>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="通知时间" width="180">
          <template #default="scope">
            <span class="notification-time">{{ formatTime(scope.row.createTime) }}</span>
          </template>
        </el-table-column>
        <el-table-column label="状态" width="80">
          <template #default="scope">
            <el-tag :type="scope.row.status === 'unread' ? 'warning' : 'success'" size="small">
              {{ scope.row.status === 'unread' ? '未读' : '已读' }}
            </el-tag>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="240" fixed="right">
          <template #default="scope">
            <div class="action-buttons">
              <el-button
                type="primary"
                size="small"
                :disabled="scope.row.status === 'read'"
                class="action-btn"
                @click="handleMarkAsRead(scope.row)"
              >
                <el-icon><Check /></el-icon>
                标记已读
              </el-button>
              <el-button
                type="danger"
                size="small"
                class="action-btn"
                @click="handleDeleteNotification(scope.row.id)"
              >
                <el-icon><Delete /></el-icon>
                删除
              </el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>

      <!-- 分页 -->
      <div class="pagination-container">
        <el-pagination
          v-model:current-page="pagination.currentPage"
          v-model:page-size="pagination.pageSize"
          :page-sizes="[10, 20, 50, 100]"
          layout="total, sizes, prev, pager, next, jumper"
          :total="pagination.total"
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
        />
      </div>
    </el-card>

    <!-- 通知详情对话框 -->
    <el-dialog
      v-model="detailDialogVisible"
      :title="currentNotification?.title || '通知详情'"
      width="600px"
    >
      <div class="notification-detail">
        <div class="detail-header">
          <el-tag :type="getNotificationTypeTag(currentNotification?.type || '')">
            {{ getNotificationTypeName(currentNotification?.type || '') }}
          </el-tag>
          <span class="detail-time">{{ formatTime(currentNotification?.createTime) }}</span>
        </div>
        <div class="detail-content">
          <h4 class="detail-title">{{ currentNotification?.title }}</h4>
          <p class="detail-desc">{{ currentNotification?.description }}</p>
          <div v-if="currentNotification?.meta" class="detail-meta">
            <h5>相关信息：</h5>
            <pre>{{ JSON.stringify(currentNotification.meta, null, 2) }}</pre>
          </div>
        </div>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="detailDialogVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Check, Search, RefreshRight, Delete, ArrowDown, View } from '@element-plus/icons-vue'

// 响应式数据
const filterForm = reactive({
  type: '',
  status: ''
})

const pagination = reactive({
  currentPage: 1,
  pageSize: 10,
  total: 100
})

const notificationList = ref([])
const detailDialogVisible = ref(false)
const currentNotification = ref(null)

// 加载通知列表
const loadNotificationList = async () => {
  try {
    // 实际项目中这里会调用API获取通知数据
    // const response = await notificationApi.getList({
    //   page: pagination.currentPage,
    //   pageSize: pagination.pageSize,
    //   ...filterForm
    // })
    // notificationList.value = response.data.list
    // pagination.total = response.data.total

    // 模拟数据
    notificationList.value = [
      {
        id: '1',
        title: '系统更新通知',
        description: '系统将于今晚23:00进行维护更新，预计持续30分钟，请提前做好准备。',
        type: 'system',
        status: 'unread',
        createTime: '2026-02-13 15:30:00',
        meta: {
          version: 'v2.0.0',
          maintenanceTime: '2026-02-13 23:00:00',
          duration: '30分钟'
        }
      },
      {
        id: '2',
        title: '新用户注册提醒',
        description: '有新用户注册，用户名：testuser123，邮箱：test@example.com',
        type: 'business',
        status: 'unread',
        createTime: '2026-02-13 14:20:00',
        meta: {
          username: 'testuser123',
          email: 'test@example.com',
          registerTime: '2026-02-13 14:15:00'
        }
      },
      {
        id: '3',
        title: '数据备份提醒',
        description: '数据库备份已完成，备份文件大小：1.2GB，备份时间：2026-02-13 00:00:00',
        type: 'reminder',
        status: 'read',
        createTime: '2026-02-13 00:05:00',
        meta: {
          backupSize: '1.2GB',
          backupTime: '2026-02-13 00:00:00',
          backupPath: '/backup/db/20260213.sql'
        }
      }
    ]
  } catch (_error) {
    ElMessage.error('加载通知列表失败')
  }
}

// 搜索
const handleSearch = () => {
  pagination.currentPage = 1
  loadNotificationList()
}

// 重置
const handleReset = () => {
  Object.assign(filterForm, {
    type: '',
    status: ''
  })
  handleSearch()
}

// 分页大小变化
const handleSizeChange = size => {
  pagination.pageSize = size
  handleSearch()
}

// 当前页变化
const handleCurrentChange = current => {
  pagination.currentPage = current
  loadNotificationList()
}

// 标记为已读
const handleMarkAsRead = async notification => {
  try {
    // 实际项目中这里会调用API更新通知状态
    // await notificationApi.markAsRead(notification.id)

    // 模拟更新成功
    notification.status = 'read'
    ElMessage.success('通知已标记为已读')
  } catch (_error) {
    ElMessage.error('标记失败')
  }
}

// 全部标为已读
const handleMarkAllAsRead = async () => {
  try {
    // 实际项目中这里会调用API更新所有通知状态
    // await notificationApi.markAllAsRead()

    // 模拟更新成功
    notificationList.value.forEach(notification => {
      notification.status = 'read'
    })
    ElMessage.success('所有通知已标为已读')
  } catch (_error) {
    ElMessage.error('标记失败')
  }
}

// 删除通知
const handleDeleteNotification = async id => {
  try {
    await ElMessageBox.confirm('确定要删除该通知吗？删除后不可恢复', '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })

    // 实际项目中这里会调用API删除通知
    // await notificationApi.delete(id)

    // 模拟删除成功
    notificationList.value = notificationList.value.filter(item => item.id !== id)
    ElMessage.success('通知已删除')
  } catch (_error) {
    if (_error !== 'cancel') {
      ElMessage.error('删除失败')
    }
  }
}

// 查看通知详情
const handleViewDetail = notification => {
  currentNotification.value = notification
  detailDialogVisible.value = true

  // 如果是未读通知，自动标记为已读
  if (notification.status === 'unread') {
    handleMarkAsRead(notification)
  }
}

// 表格行样式
const tableRowClassName = ({ row }) => {
  return row.status === 'unread' ? 'notification-unread' : ''
}

// 获取通知类型标签
const getNotificationTypeTag = type => {
  const tagMap = {
    system: 'info',
    business: 'success',
    reminder: 'warning'
  }
  return tagMap[type] || 'info'
}

// 获取通知类型名称
const getNotificationTypeName = type => {
  const nameMap = {
    system: '系统通知',
    business: '业务通知',
    reminder: '提醒通知'
  }
  return nameMap[type] || '系统通知'
}

// 格式化时间
const formatTime = time => {
  if (!time) return ''
  return new Date(time).toLocaleString('zh-CN')
}

// 初始化
loadNotificationList()
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.notification-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e7eb 100%);
  padding: $spacing-xl;

  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-xl;
    padding-bottom: $spacing-md;
    border-bottom: 2px solid rgba(39, 169, 226, 0.2);

    .page-title {
      font-size: 28px;
      font-weight: 700;
      color: #2c3e50;
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    .el-button--primary {
      background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
      border: none;
      box-shadow: 0 4px 12px rgba(39, 169, 226, 0.3);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 6px 16px rgba(39, 169, 226, 0.4);
      }
    }
  }

  .filter-card {
    margin-bottom: $spacing-xl;
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);

    .el-card__body {
      padding: $spacing-lg;
    }
  }

  .filter-form {
    display: flex;
    align-items: center;
    gap: $spacing-lg;

    .el-form-item {
      margin-bottom: 0;

      .el-input,
      .el-select {
        width: 180px;
        border-radius: $border-radius-base;
        transition: all 0.3s ease;

        &:hover {
          box-shadow: 0 0 0 2px rgba(39, 169, 226, 0.2);
        }

        &.is-focus {
          box-shadow: 0 0 0 3px rgba(39, 169, 226, 0.3);
        }

        .el-input__wrapper,
        .el-select__wrapper {
          border-radius: $border-radius-base;
        }
      }
    }

    .el-button {
      border-radius: $border-radius-base;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-1px);
      }

      &--primary {
        background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);
      }
    }
  }

  /* 修复Element Plus选择器样式 */
  :deep(.el-select) {
    .el-select__trigger {
      height: 32px;
      line-height: 32px;
    }

    .el-select__caret {
      line-height: 32px;
    }
  }

  /* 修复Element Plus下拉菜单样式 */
  :deep(.el-select-dropdown) {
    border-radius: $border-radius-base;
    box-shadow: $box-shadow-dark;
    border: 1px solid $border-color-light;

    .el-select-dropdown__item {
      padding: 8px 16px;
      transition: all 0.2s ease;

      &:hover {
        background-color: $primary-light;
        color: $primary-color;
      }

      &:focus {
        background-color: $primary-light;
      }
    }
  }

  .notification-card {
    border-radius: $border-radius-lg;
    overflow: hidden;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);

    .el-card__body {
      padding: $spacing-lg;
    }

    .el-table {
      border-radius: $border-radius-base;
      overflow: hidden;

      th {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        font-weight: 600;
        color: #495057;
        padding: 16px;
      }

      td {
        padding: 14px 16px;
        transition: background-color 0.2s ease;

        &:hover {
          background-color: rgba(39, 169, 226, 0.05);
        }
      }

      .notification-unread {
        background-color: rgba(255, 193, 7, 0.03);

        td {
          font-weight: 500;

          &:hover {
            background-color: rgba(255, 193, 7, 0.08);
          }
        }
      }
    }

    .notification-content {
      cursor: pointer;
      transition: all 0.3s ease;

      &:hover {
        transform: translateX(4px);
      }

      .notification-title {
        font-size: 14px;
        font-weight: 600;
        color: #2c3e50;
        margin: 0 0 4px 0;
      }

      .notification-desc {
        font-size: 13px;
        color: #64748b;
        margin: 0;
        line-height: 1.4;
      }
    }

    .notification-time {
      font-size: 13px;
      color: #94a3b8;
    }

    .action-buttons {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-direction: row;
      flex-wrap: nowrap;
      width: 100%;

      .action-btn {
        border-radius: 6px;
        transition: all 0.2s ease;
        min-width: 100px;
        justify-content: center;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
        }
      }
    }
  }

  .pagination-container {
    display: flex;
    justify-content: flex-end;
    margin-top: $spacing-xl;

    .el-pagination {
      .el-pager li {
        border-radius: 4px;
        transition: all 0.3s ease;

        &.is-active {
          background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
          border-color: #27a9e2;
        }

        &:hover:not(.is-active) {
          color: #27a9e2;
        }
      }
    }
  }

  .notification-detail {
    .detail-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: $spacing-lg;
      padding-bottom: $spacing-md;
      border-bottom: 1px solid #e9ecef;

      .detail-time {
        font-size: 13px;
        color: #94a3b8;
      }
    }

    .detail-content {
      .detail-title {
        font-size: 16px;
        font-weight: 600;
        color: #2c3e50;
        margin: 0 0 $spacing-md 0;
      }

      .detail-desc {
        font-size: 14px;
        color: #495057;
        line-height: 1.6;
        margin: 0 0 $spacing-lg 0;
      }

      .detail-meta {
        background: #f8f9fa;
        padding: $spacing-md;
        border-radius: $border-radius-base;
        border: 1px solid #e9ecef;

        h5 {
          font-size: 14px;
          font-weight: 600;
          color: #495057;
          margin: 0 0 $spacing-sm 0;
        }

        pre {
          font-size: 12px;
          color: #64748b;
          background: #ffffff;
          padding: $spacing-sm;
          border-radius: $border-radius-sm;
          border: 1px solid #e2e8f0;
          overflow-x: auto;
          margin: 0;
        }
      }
    }
  }

  .dialog-footer {
    display: flex;
    justify-content: flex-end;
    gap: $spacing-md;
    padding-top: $spacing-lg;
    border-top: 1px solid #e9ecef;

    .el-button {
      border-radius: $border-radius-base;
      padding: 8px 24px;
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-1px);
      }

      &--primary {
        background: linear-gradient(135deg, #27a9e2 0%, #1976d2 100%);
        border: none;
        box-shadow: 0 3px 8px rgba(39, 169, 226, 0.3);

        &:hover {
          box-shadow: 0 5px 12px rgba(39, 169, 226, 0.4);
        }
      }
    }
  }
}

// 动画效果
.el-dialog {
  border-radius: $border-radius-base;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
  animation: dialogFadeIn 0.3s ease-out;

  .el-dialog__header {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    padding: $spacing-lg;
    border-bottom: 1px solid #e9ecef;

    .el-dialog__title {
      font-size: 18px;
      font-weight: 600;
      color: #2c3e50;
    }
  }

  .el-dialog__body {
    padding: $spacing-xl;
  }
}

@keyframes dialogFadeIn {
  from {
    opacity: 0;
    transform: scale(0.9) translateY(-20px);
  }
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
  }
}

// 响应式调整
@media (max-width: 1024px) {
  .notification-view {
    padding: $spacing-lg;

    .page-title {
      font-size: 24px;
    }

    .filter-form {
      flex-wrap: wrap;
      gap: $spacing-md;
    }

    .el-table {
      th,
      td {
        padding: 12px 14px;
      }
    }
  }
}

@media (max-width: 768px) {
  .notification-view {
    padding: $spacing-md;

    .page-title {
      font-size: 20px;
    }

    .el-table {
      th,
      td {
        padding: 10px 12px;
        font-size: 13px;
      }
    }

    .action-buttons {
      flex-direction: column;
      align-items: flex-start;

      .el-button {
        width: 100%;
      }
    }
  }
}
</style>
