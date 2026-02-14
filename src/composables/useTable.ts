import { ref, reactive, computed } from 'vue'

interface TableState {
  pageNum: number
  pageSize: number
  total: number
}

interface UseTableOptions {
  defaultPageSize?: number
  defaultPageNum?: number
  immediate?: boolean
}

export function useTable<T = any>(
  fetchFn: (params: { pageNum: number; pageSize: number }) => Promise<{ list: T[]; total: number }>,
  options: UseTableOptions = {}
) {
  const {
    defaultPageSize = 10,
    defaultPageNum = 1,
    immediate = true
  } = options

  const loading = ref(false)
  const dataSource = ref<T[]>([])
  const state = reactive<TableState>({
    pageNum: defaultPageNum,
    pageSize: defaultPageSize,
    total: 0
  })

  const pagination = computed(() => ({
    current: state.pageNum,
    pageSize: state.pageSize,
    total: state.total,
    showSizeChanger: true,
    showQuickJumper: true,
    showTotal: (total: number) => `共 ${total} 条`
  }))

  async function fetchData() {
    loading.value = true
    try {
      const { list, total } = await fetchFn({
        pageNum: state.pageNum,
        pageSize: state.pageSize
      })
      dataSource.value = list
      state.total = total
    } catch (error) {
      console.error('Failed to fetch data:', error)
    } finally {
      loading.value = false
    }
  }

  function reload() {
    state.pageNum = 1
    fetchData()
  }

  function setPageNum(pageNum: number) {
    state.pageNum = pageNum
    fetchData()
  }

  function setPageSize(pageSize: number) {
    state.pageSize = pageSize
    state.pageNum = 1
    fetchData()
  }

  function resetState() {
    state.pageNum = defaultPageNum
    state.pageSize = defaultPageSize
    state.total = 0
    dataSource.value = []
  }

  if (immediate) {
    fetchData()
  }

  return {
    loading,
    dataSource,
    state,
    pagination,
    fetchData,
    reload,
    setPageNum,
    setPageSize,
    resetState
  }
}

export type UseTableReturn<T = any> = ReturnType<typeof useTable<T>>

export default useTable
