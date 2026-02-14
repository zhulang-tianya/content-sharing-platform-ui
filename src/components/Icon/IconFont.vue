<template>
  <el-icon
:size="size"
:color="color"
:class="iconClass"
@click="handleClick">
    <component :is="iconComponent" />
  </el-icon>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import * as Icons from '@element-plus/icons-vue'

export interface IconProps {
  icon: string
  size?: number | string
  color?: string
  class?: string
}

const props = defineProps<IconProps>()

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

const iconComponent = computed(() => {
  return (Icons as any)[props.icon] || null
})

const iconClass = computed(() => {
  return ['icon-font', props.class]
})

function handleClick(event: MouseEvent) {
  emit('click', event)
}
</script>

<style scoped lang="scss">
.icon-font {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
</style>
