<template>
  <el-button
    :type="type"
    :size="size"
    :icon="icon"
    :native-type="nativeType"
    :loading="loading"
    :disabled="disabled"
    :plain="plain"
    :text="text"
    :bg="bg"
    :link="link"
    :round="round"
    :circle="circle"
    :color="color"
    :dark="dark"
    :auto-insert-space="autoInsertSpace"
    class="basic-button"
    @click="handleClick"
  >
    <slot />
  </el-button>
</template>

<script setup lang="ts">
export interface ButtonProps {
  type?: 'primary' | 'success' | 'warning' | 'danger' | 'info' | 'default'
  size?: 'large' | 'default' | 'small'
  icon?: string | any
  nativeType?: 'button' | 'submit' | 'reset'
  loading?: boolean
  disabled?: boolean
  plain?: boolean
  text?: boolean
  bg?: boolean
  link?: boolean
  round?: boolean
  circle?: boolean
  color?: string
  dark?: boolean
  autoInsertSpace?: boolean
}

const props = withDefaults(defineProps<ButtonProps>(), {
  type: 'default',
  size: 'default',
  nativeType: 'button',
  loading: false,
  disabled: false,
  plain: false,
  text: false,
  bg: false,
  link: false,
  round: false,
  circle: false,
  dark: false,
  autoInsertSpace: false
})

const emit = defineEmits<{
  click: [event: MouseEvent]
}>()

function handleClick(event: MouseEvent) {
  if (!props.loading && !props.disabled) {
    emit('click', event)
  }
}
</script>

<style scoped lang="scss">
.basic-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}
</style>
