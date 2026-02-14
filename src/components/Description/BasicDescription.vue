<template>
  <el-descriptions
    :title="title"
    :column="column"
    :border="border"
    :direction="direction"
    :size="size"
    :label-style="labelStyle"
    :content-style="contentStyle"
    class="basic-description"
  >
    <template #title>
      <slot name="title">
        <span v-if="title">{{ title }}</span>
      </slot>
    </template>

    <template #extra>
      <slot name="extra" />
    </template>

    <el-descriptions-item
      v-for="item in schema"
      :key="item.field"
      :label="item.label"
      :span="item.span || 1"
      :label-style="item.labelStyle"
      :content-style="item.contentStyle"
    >
      <template v-if="item.slot">
        <slot :name="item.slot" :value="data[item.field]" :data="data" />
      </template>
      <template v-else-if="item.render">
        {{ item.render(data[item.field], data) }}
      </template>
      <template v-else-if="item.enum">
        {{ getEnumLabel(item.enum, data[item.field]) }}
      </template>
      <template v-else-if="item.dateFormat">
        {{ formatDate(data[item.field], item.dateFormat) }}
      </template>
      <template v-else>
        {{ data[item.field] ?? item.defaultValue ?? '-' }}
      </template>
    </el-descriptions-item>
  </el-descriptions>
</template>

<script setup lang="ts">
import { formatDate } from '@/utils/date'

export interface DescriptionSchema {
  field: string
  label: string
  span?: number
  slot?: string
  render?: (value: any, data: any) => string
  enum?: Record<string, string>
  dateFormat?: string
  defaultValue?: any
  labelStyle?: Record<string, string>
  contentStyle?: Record<string, string>
}

export interface DescriptionProps {
  title?: string
  column?: number
  border?: boolean
  direction?: 'horizontal' | 'vertical'
  size?: 'large' | 'default' | 'small'
  labelStyle?: Record<string, string>
  contentStyle?: Record<string, string>
  schema: DescriptionSchema[]
  data: Record<string, any>
}

const props = withDefaults(defineProps<DescriptionProps>(), {
  column: 3,
  border: true,
  direction: 'horizontal',
  size: 'default',
  labelStyle: () => ({ width: '120px' }),
  data: () => ({})
})

function getEnumLabel(enumObj: Record<string, string>, value: any): string {
  return enumObj[value] || value || '-'
}
</script>

<style scoped lang="scss">
.basic-description {
  margin-bottom: 20px;
}
</style>
