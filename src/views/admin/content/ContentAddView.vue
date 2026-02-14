<template>
  <div class="content-add-view">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2 class="page-title">添加内容</h2>
      <div class="page-actions">
        <el-button @click="handleCancel">取消</el-button>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
      </div>
    </div>

    <!-- 表单 -->
    <div class="form-container">
      <el-card shadow="hover">
        <el-form
          ref="contentFormRef"
          :model="contentForm"
          :rules="contentRules"
          label-width="120px"
        >
          <el-form-item label="标题" prop="title">
            <el-input
              v-model="contentForm.title"
              placeholder="请输入内容标题"
              style="width: 600px"
            />
          </el-form-item>

          <el-form-item label="分类" prop="categoryId">
            <el-select
              v-model="contentForm.categoryId"
              placeholder="请选择分类"
              style="width: 300px"
              popper-append-to-body
            >
              <el-option label="技术文档" value="1" />
              <el-option label="博客文章" value="2" />
              <el-option label="新闻资讯" value="3" />
              <el-option label="教程指南" value="4" />
            </el-select>
          </el-form-item>

          <el-form-item label="标签">
            <el-tag
              v-for="tag in contentForm.tags"
              :key="tag"
              closable
              style="margin-right: 10px; margin-bottom: 10px"
              @close="handleTagClose(tag)"
            >
              {{ tag }}
            </el-tag>
            <el-input
              v-model="inputTag"
              placeholder="输入标签后按Enter添加"
              style="width: 300px; margin-bottom: 10px"
              @keyup.enter="handleTagAdd"
            />
          </el-form-item>

          <el-form-item label="封面图片">
            <el-upload
              class="upload-demo"
              action="#"
              :on-preview="handlePictureCardPreview"
              :on-remove="handleRemove"
              :before-upload="beforeUpload"
              multiple
              :limit="1"
              :file-list="fileList"
              list-type="picture-card"
            >
              <el-icon><Plus /></el-icon>
              <template #tip>
                <div class="el-upload__tip">请上传jpg/png文件，大小不超过2MB</div>
              </template>
            </el-upload>
            <el-dialog v-model="dialogVisible">
              <img w-full :src="dialogImageUrl" alt="预览图片" />
            </el-dialog>
          </el-form-item>

          <el-form-item label="摘要" prop="summary">
            <el-input
              v-model="contentForm.summary"
              type="textarea"
              :rows="3"
              placeholder="请输入内容摘要"
              style="width: 600px"
            />
          </el-form-item>

          <el-form-item label="内容" prop="content">
            <div
              class="editor-container"
              style="width: 800px; min-height: 400px; border: 1px solid #dcdfe6; border-radius: 4px"
            >
              <!-- 这里可以集成富文本编辑器，如wangEditor或tinymce -->
              <el-input
                v-model="contentForm.content"
                type="textarea"
                :rows="10"
                placeholder="请输入内容正文"
                style="width: 100%; height: 100%"
              />
            </div>
          </el-form-item>

          <el-form-item label="状态" prop="status">
            <el-radio-group v-model="contentForm.status">
              <el-radio label="1">正常</el-radio>
              <el-radio label="0">下架</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="是否置顶">
            <el-switch v-model="contentForm.isTop" />
          </el-form-item>

          <el-form-item label="是否推荐">
            <el-switch v-model="contentForm.isRecommend" />
          </el-form-item>
        </el-form>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'

// 路由
const router = useRouter()

// 响应式状态
const contentFormRef = ref(null)
const dialogVisible = ref(false)
const dialogImageUrl = ref('')
const inputTag = ref('')

// 文件列表
const fileList = ref([])

// 内容表单
const contentForm = reactive({
  title: '',
  categoryId: '',
  tags: [],
  summary: '',
  content: '',
  status: 1,
  isTop: false,
  isRecommend: false
})

// 表单验证规则
const contentRules = {
  title: [
    { required: true, message: '请输入内容标题', trigger: 'blur' },
    { min: 2, max: 100, message: '标题长度应在2-100个字符之间', trigger: 'blur' }
  ],
  categoryId: [{ required: true, message: '请选择分类', trigger: 'change' }],
  summary: [
    { required: true, message: '请输入内容摘要', trigger: 'blur' },
    { min: 10, max: 500, message: '摘要长度应在10-500个字符之间', trigger: 'blur' }
  ],
  content: [{ required: true, message: '请输入内容正文', trigger: 'blur' }]
}

// 处理标签添加
const handleTagAdd = () => {
  if (inputTag.value && !contentForm.tags.includes(inputTag.value)) {
    contentForm.tags.push(inputTag.value)
  }
  inputTag.value = ''
}

// 处理标签删除
const handleTagClose = tag => {
  contentForm.tags = contentForm.tags.filter(item => item !== tag)
}

// 处理图片上传
const handleRemove = (file, fileList) => {
  console.log(file, fileList)
}

// 处理图片预览
const handlePictureCardPreview = file => {
  dialogImageUrl.value = file.url
  dialogVisible.value = true
}

// 图片上传前校验
const beforeUpload = file => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt2M = file.size / 1024 / 1024 < 2

  if (!isJpgOrPng) {
    ElMessage.error('只允许上传jpg/png文件！')
    return false
  }
  if (!isLt2M) {
    ElMessage.error('图片大小不能超过2MB！')
    return false
  }
  return true
}

// 处理表单提交
const handleSubmit = async () => {
  if (!contentFormRef.value) return

  try {
    await contentFormRef.value.validate()
    console.log('提交表单:', contentForm)
    // 这里应该调用API保存内容
    ElMessage.success('保存成功')
    router.push('/admin/content/list')
  } catch (_error) {
    console.error('表单验证失败:', _error)
  }
}

// 处理取消
const handleCancel = () => {
  router.push('/admin/content/list')
}
</script>

<style scoped lang="scss">
// 导入变量
@use '@/styles/variables.scss' as *;

.content-add-view {
  .page-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacing-lg;

    .page-title {
      font-size: $font-size-h2;
      font-weight: $font-weight-bold;
      color: $dark-gray;
    }

    .page-actions {
      display: flex;
      gap: $spacing-md;
    }
  }

  .form-container {
    margin-bottom: $spacing-lg;
  }

  .editor-container {
    position: relative;
  }
}

// 深色主题
:deep(.dark) {
  .content-add-view {
    .page-header {
      .page-title {
        color: $dark-text;
      }
    }
  }
}
</style>
