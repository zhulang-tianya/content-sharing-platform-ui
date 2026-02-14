import { ref, unref } from 'vue'
import type { MaybeRef } from '@/types/global'

export function useLoading(initLoading: MaybeRef<boolean> = false) {
  const loading = ref(unref(initLoading))

  function setLoading(value: boolean) {
    loading.value = value
  }

  function startLoading() {
    loading.value = true
  }

  function stopLoading() {
    loading.value = false
  }

  function withLoading<T extends (...args: any[]) => Promise<any>>(
    fn: T
  ): (...args: Parameters<T>) => Promise<ReturnType<T>> {
    return async (...args: Parameters<T>) => {
      startLoading()
      try {
        return await fn(...args)
      } finally {
        stopLoading()
      }
    }
  }

  return {
    loading,
    setLoading,
    startLoading,
    stopLoading,
    withLoading
  }
}

export type UseLoadingReturn = ReturnType<typeof useLoading>

export default useLoading
