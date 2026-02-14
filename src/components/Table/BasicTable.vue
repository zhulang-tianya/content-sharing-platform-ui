<template>
  <div class="basic-table">
    <el-table
      ref="tableRef"
      v-loading="loading"
      :data="dataSource"
      :border="border"
      :stripe="stripe"
      :size="size"
      :height="height"
      :max-height="maxHeight"
      :row-key="rowKey"
      :highlight-current-row="highlightCurrentRow"
      @selection-change="handleSelectionChange"
      @sort-change="handleSortChange"
      @row-click="handleRowClick"
    >
      <template v-for="column in columns" :key="column.prop">
        <el-table-column
          v-if="column.type === 'selection'"
          type="selection"
          :width="column.width || 55"
          :align="column.align || 'center'"
        />
        <el-table-column
          v-else-if="column.type === 'index'"
          type="index"
          :label="column.label || '序号'"
          :width="column.width || 60"
          :align="column.align || 'center'"
        />
        <el-table-column
          v-else
          :prop="column.prop"
          :label="column.label"
          :width="column.width"
          :min-width="column.minWidth"
          :fixed="column.fixed"
          :sortable="column.sortable"
          :align="column.align || 'center'"
          :show-overflow-tooltip="column.showOverflowTooltip !== false"
        >
          <template #default="scope">
            <template v-if="column.slot">
              <slot :name="column.slot" :row="scope.row" :index="scope.$index" />
            </template>
            <template v-else-if="column.render">
              <component :is="column.render(scope.row, scope.$index)" />
            </template>
            <template v-else-if="column.enum && column.prop">
              {{ getEnumLabel(column.enum, scope.row[column.prop]) }}
            </template>
            <template v-else-if="column.dateFormat && column.prop">
              {{ formatDate(scope.row[column.prop], column.dateFormat) }}
            </template>
            <template v-else-if="column.prop">
              {{ scope.row[column.prop] }}
            </template>
          </template>
        </el-table-column>
      </template>

      <template #empty>
        <el-empty :description="emptyText" />
      </template>
    </el-table>

    <div v-if="showPagination" class="pagination-wrapper">
      <el-pagination
        v-model:current-page="currentPage"
        v-model:page-size="pageSize"
        :page-sizes="pageSizes"
        :total="total"
        :layout="paginationLayout"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { formatDate } from '@/utils/date'

export interface TableColumn {
  prop?: string
  label?: string
  width?: number | string
  minWidth?: number | string
  fixed?: 'left' | 'right' | boolean
  sortable?: boolean | 'custom'
  align?: 'left' | 'center' | 'right'
  type?: 'selection' | 'index' | 'expand'
  slot?: string
  render?: (row: any, index: number) => any
  enum?: Record<string, string>
  dateFormat?: string
  showOverflowTooltip?: boolean
}

export interface TableProps {
  dataSource: any[]
  columns: TableColumn[]
  loading?: boolean
  border?: boolean
  stripe?: boolean
  size?: 'large' | 'default' | 'small'
  height?: number | string
  maxHeight?: number | string
  rowKey?: string | ((row: any) => string)
  highlightCurrentRow?: boolean
  showPagination?: boolean
  total?: number
  pageNum?: number
  pageSize?: number
  pageSizes?: number[]
  paginationLayout?: string
  emptyText?: string
}

const props = withDefaults(defineProps<TableProps>(), {
  loading: false,
  border: true,
  stripe: false,
  size: 'default',
  showPagination: true,
  total: 0,
  pageNum: 1,
  pageSize: 10,
  pageSizes: () => [10, 20, 50, 100],
  paginationLayout: 'total, sizes, prev, pager, next, jumper',
  emptyText: '暂无数据'
})

const emit = defineEmits<{
  'update:pageNum': [value: number]
  'update:pageSize': [value: number]
  'selection-change': [selection: any[]]
  'sort-change': [sort: { prop: string; order: string }]
  'row-click': [row: any, column: any, event: Event]
  'page-change': [pageNum: number, pageSize: number]
}>()

const tableRef = ref()
const currentPage = ref(props.pageNum)
const pageSize = ref(props.pageSize)

watch(
  () => props.pageNum,
  (val) => {
    currentPage.value = val
  }
)

watch(
  () => props.pageSize,
  (val) => {
    pageSize.value = val
  }
)

function getEnumLabel(enumObj: Record<string, string>, value: any): string {
  return enumObj[value] || value
}

function handleSelectionChange(selection: any[]) {
  emit('selection-change', selection)
}

function handleSortChange({ prop, order }: { prop: string; order: string }) {
  emit('sort-change', { prop, order })
}

function handleRowClick(row: any, column: any, event: Event) {
  emit('row-click', row, column, event)
}

function handleSizeChange(val: number) {
  emit('update:pageSize', val)
  emit('page-change', currentPage.value, val)
}

function handleCurrentChange(val: number) {
  emit('update:pageNum', val)
  emit('page-change', val, pageSize.value)
}

function clearSelection() {
  tableRef.value?.clearSelection()
}

function toggleRowSelection(row: any, selected?: boolean) {
  tableRef.value?.toggleRowSelection(row, selected)
}

function toggleAllSelection() {
  tableRef.value?.toggleAllSelection()
}

defineExpose({
  clearSelection,
  toggleRowSelection,
  toggleAllSelection,
  tableRef
})
</script>

<style scoped lang="scss">
.basic-table {
  width: 100%;

  .pagination-wrapper {
    display: flex;
    justify-content: flex-end;
    padding: 16px 0;
  }
}
</style>
