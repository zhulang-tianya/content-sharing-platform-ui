<template>
  <el-card
    :header="header"
    :shadow="shadow"
    :body-style="bodyStyle"
    class="basic-card"
  >
    <template #header>
      <slot name="header">
        <div v-if="header" class="card-header">
          <span class="card-title">{{ header }}</span>
          <div v-if="$slots.extra" class="card-extra">
            <slot name="extra" />
          </div>
        </div>
      </slot>
    </template>

    <slot />

    <template #footer>
      <slot name="footer" />
    </template>
  </el-card>
</template>

<script setup lang="ts">
export interface CardProps {
  header?: string
  shadow?: 'always' | 'hover' | 'never'
  bodyStyle?: Record<string, string>
}

withDefaults(defineProps<CardProps>(), {
  shadow: 'hover',
  bodyStyle: () => ({ padding: '20px' })
})
</script>

<style scoped lang="scss">
.basic-card {
  .card-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    .card-title {
      font-size: 16px;
      font-weight: 600;
    }

    .card-extra {
      display: flex;
      align-items: center;
    }
  }
}
</style>
