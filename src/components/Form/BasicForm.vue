<template>
  <el-form
    ref="formRef"
    :model="modelValue"
    :rules="rules"
    :label-width="labelWidth"
    :label-position="labelPosition"
    :size="size"
    :disabled="disabled"
    class="basic-form"
  >
    <el-row :gutter="gutter">
      <template v-for="item in schemas" :key="item.field">
        <el-col :span="item.span || span">
          <el-form-item
            :label="item.label"
            :prop="item.field"
            :class="{ 'is-required': item.required }"
          >
            <template v-if="item.slot">
              <slot :name="item.slot" :model="modelValue" :field="item.field" />
            </template>

            <template v-else-if="item.component === 'input'">
              <el-input
                v-model="modelValue[item.field]"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :maxlength="item.maxlength"
                :show-word-limit="item.showWordLimit"
                :type="item.inputType || 'text'"
                :rows="item.rows"
                @change="handleChange(item.field, $event)"
              />
            </template>

            <template v-else-if="item.component === 'select'">
              <el-select
                v-model="modelValue[item.field]"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :filterable="item.filterable"
                :multiple="item.multiple"
                style="width: 100%"
                @change="handleChange(item.field, $event)"
              >
                <el-option
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                  :disabled="option.disabled"
                />
              </el-select>
            </template>

            <template v-else-if="item.component === 'date'">
              <el-date-picker
                v-model="modelValue[item.field]"
                :type="item.dateType || 'date'"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :format="item.format"
                :value-format="item.valueFormat"
                style="width: 100%"
                @change="handleChange(item.field, $event)"
              />
            </template>

            <template v-else-if="item.component === 'time'">
              <el-time-picker
                v-model="modelValue[item.field]"
                :placeholder="item.placeholder || `请选择${item.label}`"
                :disabled="item.disabled"
                :clearable="item.clearable !== false"
                :format="item.format"
                style="width: 100%"
                @change="handleChange(item.field, $event)"
              />
            </template>

            <template v-else-if="item.component === 'radio'">
              <el-radio-group
                v-model="modelValue[item.field]"
                :disabled="item.disabled"
                @change="handleChange(item.field, $event)"
              >
                <el-radio
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.value"
                  :disabled="option.disabled"
                >
                  {{ option.label }}
                </el-radio>
              </el-radio-group>
            </template>

            <template v-else-if="item.component === 'checkbox'">
              <el-checkbox-group
                v-model="modelValue[item.field]"
                :disabled="item.disabled"
                @change="handleChange(item.field, $event)"
              >
                <el-checkbox
                  v-for="option in item.options"
                  :key="option.value"
                  :label="option.value"
                  :disabled="option.disabled"
                >
                  {{ option.label }}
                </el-checkbox>
              </el-checkbox-group>
            </template>

            <template v-else-if="item.component === 'switch'">
              <el-switch
                v-model="modelValue[item.field]"
                :disabled="item.disabled"
                :active-text="item.activeText"
                :inactive-text="item.inactiveText"
                @change="handleChange(item.field, $event)"
              />
            </template>

            <template v-else-if="item.component === 'number'">
              <el-input-number
                v-model="modelValue[item.field]"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                :min="item.min"
                :max="item.max"
                :step="item.step"
                :precision="item.precision"
                style="width: 100%"
                @change="handleChange(item.field, $event)"
              />
            </template>

            <template v-else-if="item.component === 'textarea'">
              <el-input
                v-model="modelValue[item.field]"
                type="textarea"
                :placeholder="item.placeholder || `请输入${item.label}`"
                :disabled="item.disabled"
                :rows="item.rows || 4"
                :maxlength="item.maxlength"
                :show-word-limit="item.showWordLimit"
                @change="handleChange(item.field, $event)"
              />
            </template>
          </el-form-item>
        </el-col>
      </template>
    </el-row>

    <el-form-item v-if="showActionButton" class="form-action">
      <el-button type="primary" :loading="loading" @click="handleSubmit">
        {{ submitButtonText }}
      </el-button>
      <el-button @click="handleReset">
        {{ resetButtonText }}
      </el-button>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

type DatePickerType =
  | 'year'
  | 'years'
  | 'month'
  | 'months'
  | 'date'
  | 'dates'
  | 'week'
  | 'datetime'
  | 'datetimerange'
  | 'daterange'
  | 'monthrange'
  | 'yearrange'

export interface FormOption {
  label: string
  value: any
  disabled?: boolean
}

export interface FormSchema {
  field: string
  label: string
  component?:
    | 'input'
    | 'select'
    | 'date'
    | 'time'
    | 'radio'
    | 'checkbox'
    | 'switch'
    | 'number'
    | 'textarea'
  span?: number
  required?: boolean
  rules?: FormRules
  disabled?: boolean
  placeholder?: string
  clearable?: boolean
  options?: FormOption[]
  slot?: string
  inputType?: string
  dateType?: DatePickerType
  format?: string
  valueFormat?: string
  maxlength?: number
  showWordLimit?: boolean
  rows?: number
  filterable?: boolean
  multiple?: boolean
  min?: number
  max?: number
  step?: number
  precision?: number
  activeText?: string
  inactiveText?: string
  defaultValue?: any
}

export interface FormProps {
  modelValue: Record<string, any>
  schemas: FormSchema[]
  rules?: FormRules
  labelWidth?: string | number
  labelPosition?: 'left' | 'right' | 'top'
  size?: 'large' | 'default' | 'small'
  disabled?: boolean
  gutter?: number
  span?: number
  showActionButton?: boolean
  submitButtonText?: string
  resetButtonText?: string
  loading?: boolean
}

const props = withDefaults(defineProps<FormProps>(), {
  labelWidth: '100px',
  labelPosition: 'right',
  size: 'default',
  disabled: false,
  gutter: 20,
  span: 24,
  showActionButton: false,
  submitButtonText: '提交',
  resetButtonText: '重置',
  loading: false
})

const emit = defineEmits<{
  'update:modelValue': [value: Record<string, any>]
  submit: [value: Record<string, any>]
  reset: []
  change: [field: string, value: any]
}>()

const formRef = ref<FormInstance>()

function handleChange(field: string, value: any) {
  emit('change', field, value)
}

async function handleSubmit() {
  try {
    await formRef.value?.validate()
    emit('submit', props.modelValue)
  } catch (error) {
    console.error('Form validation failed:', error)
  }
}

function handleReset() {
  formRef.value?.resetFields()
  emit('reset')
}

function validate() {
  return formRef.value?.validate()
}

function resetFields() {
  formRef.value?.resetFields()
}

function clearValidate(props?: string | string[]) {
  formRef.value?.clearValidate(props)
}

defineExpose({
  validate,
  resetFields,
  clearValidate,
  formRef
})
</script>

<style scoped lang="scss">
.basic-form {
  .form-action {
    margin-top: 20px;
  }
}
</style>
