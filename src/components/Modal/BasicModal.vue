<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width"
    :fullscreen="fullscreen"
    :top="top"
    :modal="modal"
    :modal-class="modalClass"
    :close-on-click-modal="closeOnClickModal"
    :close-on-press-escape="closeOnPressEscape"
    :show-close="showClose"
    :draggable="draggable"
    :destroy-on-close="destroyOnClose"
    :before-close="handleBeforeClose"
    class="basic-modal"
    @open="handleOpen"
    @opened="handleOpened"
    @close="handleClose"
    @closed="handleClosed"
  >
    <template #header>
      <slot name="header">
        <span class="modal-title">{{ title }}</span>
      </slot>
    </template>

    <div v-loading="loading" class="modal-content">
      <slot />
    </div>

    <template #footer>
      <slot name="footer">
        <el-button @click="handleCancel">{{ cancelText }}</el-button>
        <el-button type="primary" :loading="loading" @click="handleConfirm">
          {{ confirmText }}
        </el-button>
      </slot>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface ModalProps {
  modelValue: boolean
  title?: string
  width?: string | number
  fullscreen?: boolean
  top?: string
  modal?: boolean
  modalClass?: string
  closeOnClickModal?: boolean
  closeOnPressEscape?: boolean
  showClose?: boolean
  draggable?: boolean
  destroyOnClose?: boolean
  loading?: boolean
  confirmText?: string
  cancelText?: string
  beforeClose?: (done: () => void) => void
}

const props = withDefaults(defineProps<ModalProps>(), {
  title: '对话框',
  width: '50%',
  fullscreen: false,
  top: '15vh',
  modal: true,
  closeOnClickModal: false,
  closeOnPressEscape: true,
  showClose: true,
  draggable: true,
  destroyOnClose: true,
  loading: false,
  confirmText: '确定',
  cancelText: '取消'
})

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  'confirm': []
  'cancel': []
  'open': []
  'opened': []
  'close': []
  'closed': []
}>()

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

function handleBeforeClose(done: () => void) {
  if (props.beforeClose) {
    props.beforeClose(done)
  } else {
    done()
  }
}

function handleOpen() {
  emit('open')
}

function handleOpened() {
  emit('opened')
}

function handleClose() {
  emit('close')
}

function handleClosed() {
  emit('closed')
}

function handleConfirm() {
  emit('confirm')
}

function handleCancel() {
  visible.value = false
  emit('cancel')
}

function open() {
  visible.value = true
}

function close() {
  visible.value = false
}

defineExpose({
  open,
  close
})
</script>

<style scoped lang="scss">
.basic-modal {
  .modal-title {
    font-size: 18px;
    font-weight: 600;
  }

  .modal-content {
    max-height: 60vh;
    overflow-y: auto;
  }
}
</style>
