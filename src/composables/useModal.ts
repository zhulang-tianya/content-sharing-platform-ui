import { ref, unref } from 'vue'
import type { MaybeRef } from '@/types/global'
import { useForm } from './useForm'

export function useModal(initVisible: MaybeRef<boolean> = false) {
  const visible = ref(unref(initVisible))
  const loading = ref(false)

  function openModal() {
    visible.value = true
  }

  function closeModal() {
    visible.value = false
    loading.value = false
  }

  function setVisible(value: boolean) {
    visible.value = value
  }

  function setLoading(value: boolean) {
    loading.value = value
  }

  async function withLoading<T extends (...args: any[]) => Promise<any>>(
    fn: T
  ): Promise<ReturnType<T>> {
    loading.value = true
    try {
      return await fn()
    } finally {
      loading.value = false
    }
  }

  return {
    visible,
    loading,
    openModal,
    closeModal,
    setVisible,
    setLoading,
    withLoading
  }
}

export function useModalWithForm<T extends Record<string, any>>(
  formOptions?: Parameters<typeof useForm<T>>[0]
) {
  const modal = useModal()
  const form = useForm<T>(formOptions)

  async function submitAndClose<R = any>(
    submitFn: (values: T) => Promise<R>
  ): Promise<{ success: boolean; data?: R; error?: any }> {
    const result = await form.handleSubmit(submitFn)
    if (result.success) {
      modal.closeModal()
    }
    return result
  }

  return {
    ...modal,
    ...form,
    submitAndClose
  }
}

export type UseModalReturn = ReturnType<typeof useModal>
export type UseModalWithFormReturn<T extends Record<string, any>> = ReturnType<
  typeof useModalWithForm<T>
>

export default useModal
