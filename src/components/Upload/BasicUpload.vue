<template>
  <div class="basic-upload">
    <el-upload
      ref="uploadRef"
      :action="action"
      :headers="headers"
      :multiple="multiple"
      :data="data"
      :name="name"
      :with-credentials="withCredentials"
      :show-file-list="showFileList"
      :drag="drag"
      :accept="accept"
      :limit="limit"
      :auto-upload="autoUpload"
      :file-list="fileList"
      :list-type="listType"
      :disabled="disabled"
      :before-upload="handleBeforeUpload"
      :on-success="handleSuccess"
      :on-error="handleError"
      :on-progress="handleProgress"
      :on-change="handleChange"
      :on-remove="handleRemove"
      :on-exceed="handleExceed"
      class="upload-wrapper"
    >
      <template v-if="listType === 'picture-card'">
        <el-icon class="upload-icon"><Plus /></el-icon>
      </template>
      <template v-else-if="drag">
        <el-icon class="el-icon--upload"><UploadFilled /></el-icon>
        <div class="el-upload__text">
          将文件拖到此处，或
          <em>点击上传</em>
        </div>
      </template>
      <template v-else>
        <el-button type="primary">
          <el-icon class="el-icon--left"><Upload /></el-icon>
          {{ buttonText }}
        </el-button>
      </template>

      <template #tip>
        <div v-if="tip" class="el-upload__tip">{{ tip }}</div>
      </template>
    </el-upload>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Plus, UploadFilled, Upload } from '@element-plus/icons-vue'
import type { UploadFile, UploadFiles, UploadInstance, UploadUserFile } from 'element-plus'

export interface UploadProps {
  action?: string
  headers?: Record<string, string>
  multiple?: boolean
  data?: Record<string, any>
  name?: string
  withCredentials?: boolean
  showFileList?: boolean
  drag?: boolean
  accept?: string
  limit?: number
  autoUpload?: boolean
  fileList?: UploadFile[]
  listType?: 'text' | 'picture' | 'picture-card'
  disabled?: boolean
  maxSize?: number
  buttonText?: string
  tip?: string
}

const props = withDefaults(defineProps<UploadProps>(), {
  action: '#',
  multiple: false,
  name: 'file',
  withCredentials: false,
  showFileList: true,
  drag: false,
  autoUpload: true,
  fileList: () => [],
  listType: 'text',
  disabled: false,
  maxSize: 10,
  buttonText: '点击上传'
})

const emit = defineEmits<{
  success: [response: any, file: UploadFile, fileList: UploadFiles]
  error: [error: Error, file: UploadFile, fileList: UploadFiles]
  progress: [event: ProgressEvent, file: UploadFile, fileList: UploadFiles]
  change: [file: UploadFile, fileList: UploadFiles]
  remove: [file: UploadFile, fileList: UploadFiles]
  exceed: [files: File[], fileList: UploadUserFile[]]
}>()

const uploadRef = ref<UploadInstance>()

function handleBeforeUpload(file: File) {
  const isLtSize = file.size / 1024 / 1024 < props.maxSize
  if (!isLtSize) {
    console.error(`文件大小不能超过 ${props.maxSize}MB!`)
    return false
  }
  return true
}

function handleSuccess(response: any, file: UploadFile, fileList: UploadFiles) {
  emit('success', response, file, fileList)
}

function handleError(error: Error, file: UploadFile, fileList: UploadFiles) {
  emit('error', error, file, fileList)
}

function handleProgress(event: ProgressEvent, file: UploadFile, fileList: UploadFiles) {
  emit('progress', event, file, fileList)
}

function handleChange(file: UploadFile, fileList: UploadFiles) {
  emit('change', file, fileList)
}

function handleRemove(file: UploadFile, fileList: UploadFiles) {
  emit('remove', file, fileList)
}

function handleExceed(files: File[], fileList: UploadUserFile[]) {
  emit('exceed', files, fileList)
}

function submit() {
  uploadRef.value?.submit()
}

function clearFiles() {
  uploadRef.value?.clearFiles()
}

function abort(file?: UploadFile) {
  if (file && uploadRef.value) {
    uploadRef.value.abort(file)
  }
}

defineExpose({
  submit,
  clearFiles,
  abort,
  uploadRef
})
</script>

<style scoped lang="scss">
.basic-upload {
  .upload-wrapper {
    width: 100%;
  }

  .upload-icon {
    font-size: 28px;
    color: #8c939d;
  }
}
</style>
