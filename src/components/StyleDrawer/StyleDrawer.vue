<template>
  <Teleport to="body">
    <div 
      class="style-drawer-container" 
      :class="{ 'visible': visible }"
    >
      <!-- 遮罩层 -->
      <div 
        class="style-drawer-mask" 
        :class="{ 'visible': visible }"
        @click="handleClose"
      />
      
      <!-- 抽屉内容 -->
      <div 
        class="style-drawer"
        :class="{ 'visible': visible }"
      >
        <div class="style-drawer-header">
          <h3>风格设置</h3>
          <el-button 
            link 
            class="close-btn"
            @click="handleClose"
          >
            <el-icon><Close /></el-icon>
          </el-button>
        </div>
        
        <div class="style-drawer-content">
          <!-- 预设风格 -->
          <div class="style-section">
            <h4>预设风格</h4>
            <div class="style-presets">
              <div 
                v-for="style in presetStyles" 
                :key="style.id"
                class="style-preset-item"
                :class="{ 'active': currentStyle === style.id }"
                @click="selectStyle(style.id)"
              >
                <div class="style-preview" :style="style.preview"/>
                <span>{{ style.name }}</span>
              </div>
            </div>
          </div>
          
          <!-- 自定义风格 -->
          <div class="style-section">
            <h4>自定义风格</h4>
            <div class="custom-style-section">
              <el-button 
                type="primary" 
                plain 
                class="custom-style-btn"
                @click="openCustomStyle"
              >
                <el-icon><Brush /></el-icon>
                自定义主题
              </el-button>
              
              <!-- 自定义选项 -->
              <div v-if="showCustomOptions" class="custom-style-options">
                <el-form label-width="80px">
                  <el-form-item label="主色调">
                    <el-color-picker 
                      v-model="customStyle.primaryColor" 
                      @change="updateCustomStyle"
                    />
                  </el-form-item>
                  
                  <el-form-item label="背景色">
                    <el-color-picker 
                      v-model="customStyle.bgColor" 
                      @change="updateCustomStyle"
                    />
                  </el-form-item>
                  
                  <el-form-item label="文本色">
                    <el-color-picker 
                      v-model="customStyle.textColor" 
                      @change="updateCustomStyle"
                    />
                  </el-form-item>
                  
                  <el-form-item>
                    <el-button type="primary" @click="saveCustomStyle">保存设置</el-button>
                    <el-button @click="resetCustomStyle">重置</el-button>
                  </el-form-item>
                </el-form>
              </div>
            </div>
          </div>
          
          <!-- 字体设置 -->
          <div class="style-section">
            <h4>字体设置</h4>
            <div class="font-settings">
              <el-select v-model="fontFamily" class="w-full mb-4" @change="updateFontFamily">
                <el-option 
                  v-for="option in fontOptions" 
                  :key="option.value" 
                  :label="option.label" 
                  :value="option.value"
                />
              </el-select>
              <div class="font-preview" :style="{ fontFamily: getCurrentFontFamily() }">
                <p class="font-preview-title">字体预览</p>
                <p class="font-preview-text">The quick brown fox jumps over the lazy dog.</p>
                <p class="font-preview-text-cn">敏捷的棕色狐狸跳过了懒狗。</p>
              </div>
            </div>
          </div>
          
          <!-- 布局设置 -->
          <div class="style-section">
            <h4>布局设置</h4>
            <div class="layout-settings">
              <el-radio-group v-model="layoutType" class="layout-options" @change="updateLayoutType">
                <el-radio-button label="compact">紧凑布局</el-radio-button>
                <el-radio-button label="comfortable">舒适布局</el-radio-button>
                <el-radio-button label="spacious">宽松布局</el-radio-button>
              </el-radio-group>
              <div class="layout-preview">
                <div class="layout-preview-header">布局预览</div>
                <div class="layout-preview-content" :class="`layout-preview-${layoutType}`">
                  <div class="layout-preview-card">卡片 1</div>
                  <div class="layout-preview-card">卡片 2</div>
                  <div class="layout-preview-card">卡片 3</div>
                </div>
              </div>
              <div class="layout-description">
                <span v-if="layoutType === 'compact'">紧凑布局：节省空间，适合小屏幕设备</span>
                <span v-else-if="layoutType === 'comfortable'">舒适布局：平衡空间和内容展示，适合大多数场景</span>
                <span v-else-if="layoutType === 'spacious'">宽松布局：更多留白，提升阅读体验，适合大屏幕设备</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Close, Brush } from '@element-plus/icons-vue'
import { useStyleStore } from '@/stores/modules/style'

// Props
const props = defineProps<{
  visible: boolean
}>()

// Emits
const emit = defineEmits<{
  (e: 'update:visible', value: boolean): void
}>()

// Store
const styleStore = useStyleStore()

// 响应式数据
const currentStyle = ref(styleStore.getCurrentStyle)
const showCustomOptions = ref(false)
const fontFamily = ref(styleStore.getFontFamily)
const layoutType = ref(styleStore.getLayoutType)

// 字体选项
const fontOptions = [
  { label: '系统默认', value: 'system' },
  { label: 'Inter', value: 'inter' },
  { label: 'Roboto', value: 'roboto' },
  { label: 'Noto Sans', value: 'noto-sans' },
  { label: '思源黑体', value: 'noto-sans-sc' },
  { label: '微软雅黑', value: 'microsoft-yahei' },
  { label: '苹方', value: 'pingfang-sc' }
]

// 预设风格
const presetStyles = [
  {
    id: 'default',
    name: '默认风格',
    preview: {
      background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
    }
  },
  {
    id: 'dark',
    name: '深色模式',
    preview: {
      background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)'
    }
  },
  {
    id: 'light',
    name: '浅色模式',
    preview: {
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)'
    }
  },
  {
    id: 'warm',
    name: '温暖风格',
    preview: {
      background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)'
    }
  },
  {
    id: 'cool',
    name: '清凉风格',
    preview: {
      background: 'linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)'
    }
  },
  {
    id: 'elegant',
    name: '优雅风格',
    preview: {
      background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)'
    }
  }
]

// 自定义风格
const customStyle = ref({
  primaryColor: styleStore.getCustomStyle.primaryColor || '#3b82f6',
  bgColor: styleStore.getCustomStyle.bgColor || '#f8fafc',
  textColor: styleStore.getCustomStyle.textColor || '#1e293b'
})

// 方法
function handleClose() {
  emit('update:visible', false)
}

function selectStyle(styleId: string) {
  styleStore.setStyle(styleId)
  currentStyle.value = styleId
  showCustomOptions.value = false
  ElMessage.success('风格已切换')
}

function openCustomStyle() {
  showCustomOptions.value = true
  currentStyle.value = 'custom'
}

function updateCustomStyle() {
  styleStore.updateCustomStyle(customStyle.value)
}

function saveCustomStyle() {
  styleStore.setStyle('custom')
  ElMessage.success('自定义风格已保存')
}

function resetCustomStyle() {
  customStyle.value = {
    primaryColor: '#3b82f6',
    bgColor: '#f8fafc',
    textColor: '#1e293b'
  }
  updateCustomStyle()
}

function updateFontFamily() {
  styleStore.setFontFamily(fontFamily.value)
  ElMessage.success('字体设置已保存')
}

function updateLayoutType() {
  styleStore.setLayoutType(layoutType.value)
  ElMessage.success('布局设置已保存')
}

function getCurrentFontFamily() {
  switch (fontFamily.value) {
    case 'system':
      return '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, "Helvetica Neue", Arial, sans-serif'
    case 'inter':
      return '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Roboto, "Helvetica Neue", Arial, sans-serif'
    case 'roboto':
      return '"Roboto", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    case 'noto-sans':
      return '"Noto Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", Arial, sans-serif'
    case 'noto-sans-sc':
      return '"Noto Sans SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Arial, sans-serif'
    case 'microsoft-yahei':
      return '"Microsoft YaHei", -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", Arial, sans-serif'
    case 'pingfang-sc':
      return '"PingFang SC", -apple-system, BlinkMacSystemFont, "Segoe UI", "Microsoft YaHei", Arial, sans-serif'
    default:
      return fontFamily.value
  }
}

// 监听外部visible变化
watch(
  () => props.visible,
  (newValue) => {
    if (newValue) {
      // 同步最新的样式设置
      currentStyle.value = styleStore.getCurrentStyle
      fontFamily.value = styleStore.getFontFamily
      layoutType.value = styleStore.getLayoutType
      customStyle.value = {
        ...styleStore.getCustomStyle
      }
    }
  }
)
</script>

<style scoped lang="scss">
@use '@/styles/variables.scss' as *;

.style-drawer-container {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: 9999;
  overflow: hidden;
  pointer-events: none;
  opacity: 0;
  transition: opacity 0.3s ease;
  
  &.visible {
    pointer-events: auto;
    opacity: 1;
  }
}

.style-drawer-mask {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba($gray-900, 0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
  
  &.visible {
    opacity: 1;
  }
}

.style-drawer {
  position: absolute;
  top: 0;
  right: 0;
  width: 360px;
  height: 100%;
  background-color: $bg-color;
  box-shadow: $shadow-xl;
  transform: translateX(100%);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
  
  &.visible {
    transform: translateX(0);
  }
}

.style-drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: $spacing-lg;
  border-bottom: 1px solid $border-color-base;
  background-color: $bg-color;
}

.style-drawer-header h3 {
  margin: 0;
  font-size: $font-size-lg;
  font-weight: $font-weight-semibold;
  color: $text-color-primary;
}

.close-btn {
  font-size: $font-size-lg;
  color: $text-color-secondary;
  &:hover {
    color: $text-color-primary;
  }
}

.style-drawer-content {
  flex: 1;
  padding: $spacing-lg;
  overflow-y: auto;
  background-color: $bg-color-page;
}

.style-section {
  margin-bottom: $spacing-xl;
  
  h4 {
    margin: 0 0 $spacing-md 0;
    font-size: $font-size-base;
    font-weight: $font-weight-medium;
    color: $text-color-primary;
  }
}

.style-presets {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacing-md;
}

.style-preset-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: $spacing-md;
  border: 2px solid $border-color-light;
  border-radius: $border-radius-lg;
  cursor: pointer;
  transition: all $transition-base;
  
  &:hover {
    border-color: $primary-color;
    box-shadow: $shadow-sm;
    transform: translateY(-2px);
  }
  
  &.active {
    border-color: $primary-color;
    box-shadow: 0 0 0 3px rgba($primary-color, 0.1);
  }
}

.style-preview {
  width: 60px;
  height: 40px;
  border-radius: $border-radius-md;
  margin-bottom: $spacing-sm;
}

.style-preset-item span {
  font-size: $font-size-sm;
  color: $text-color-secondary;
  text-align: center;
}

.custom-style-section {
  border: 1px solid $border-color-light;
  border-radius: $border-radius-lg;
  padding: $spacing-md;
  background-color: $bg-color;
}

.custom-style-btn {
  width: 100%;
  margin-bottom: $spacing-md;
}

.custom-style-options {
  margin-top: $spacing-md;
  padding-top: $spacing-md;
  border-top: 1px solid $border-color-light;
}

// 字体设置样式
.font-settings {
  .font-preview {
    padding: $spacing-lg;
    border: 1px solid $border-color-light;
    border-radius: $border-radius-lg;
    background-color: $bg-color;
    text-align: center;
    transition: all $transition-base;
    
    &:hover {
      box-shadow: $shadow-sm;
      border-color: $primary-color;
    }
  }
  
  .font-preview-title {
    margin: 0 0 $spacing-sm 0;
    font-size: $font-size-sm;
    color: $text-color-secondary;
    font-weight: $font-weight-medium;
  }
  
  .font-preview-text {
    margin: 0 0 $spacing-xs 0;
    font-size: $font-size-base;
    color: $text-color-primary;
  }
  
  .font-preview-text-cn {
    margin: 0;
    font-size: $font-size-base;
    color: $text-color-primary;
  }
}

// 布局设置样式
.layout-settings {
  .layout-options {
    margin-bottom: $spacing-lg;
    display: flex;
    flex-direction: column;
    gap: $spacing-sm;
  }
  
  .layout-preview {
    padding: $spacing-lg;
    border: 1px solid $border-color-light;
    border-radius: $border-radius-lg;
    background-color: $bg-color;
    margin-bottom: $spacing-md;
    transition: all $transition-base;
    
    &:hover {
      box-shadow: $shadow-sm;
      border-color: $primary-color;
    }
  }
  
  .layout-preview-header {
    font-size: $font-size-sm;
    color: $text-color-secondary;
    font-weight: $font-weight-medium;
    margin-bottom: $spacing-md;
    text-align: center;
  }
  
  .layout-preview-content {
    display: grid;
    gap: $spacing-md;
    
    &.layout-preview-compact {
      gap: $spacing-sm;
    }
    
    &.layout-preview-spacious {
      gap: $spacing-lg;
    }
  }
  
  .layout-preview-card {
    padding: $spacing-md;
    background-color: $bg-color;
    border: 1px solid $border-color-light;
    border-radius: $border-radius-md;
    text-align: center;
    font-size: $font-size-sm;
    color: $text-color-secondary;
    
    .layout-preview-compact & {
      padding: $spacing-sm;
      font-size: $font-size-xs;
    }
    
    .layout-preview-spacious & {
      padding: $spacing-lg;
      font-size: $font-size-base;
    }
  }
  
  .layout-description {
    font-size: $font-size-sm;
    color: $text-color-secondary;
    text-align: center;
    line-height: 1.4;
  }
}

// 响应式设计
@media (max-width: $breakpoint-md) {
  .style-drawer {
    width: 100%;
    max-width: 320px;
  }
  
  .style-presets {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .font-settings {
    .font-preview {
      padding: $spacing-md;
    }
  }
  
  .layout-settings {
    .layout-preview {
      padding: $spacing-md;
    }
  }
}

@media (max-width: $breakpoint-sm) {
  .style-drawer {
    max-width: 280px;
  }
  
  .style-drawer-content {
    padding: $spacing-md;
  }
  
  .style-section {
    margin-bottom: $spacing-lg;
  }
  
  .font-settings {
    .font-preview {
      padding: $spacing-sm;
    }
    
    .font-preview-text,
    .font-preview-text-cn {
      font-size: $font-size-sm;
    }
  }
  
  .layout-settings {
    .layout-options {
      margin-bottom: $spacing-md;
    }
    
    .layout-preview {
      padding: $spacing-sm;
    }
  }
}
</style>