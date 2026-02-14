import { ref, reactive } from 'vue'
import type { FormInstance, FormRules } from 'element-plus'

interface UseFormOptions<T> {
  defaultValues?: T
  rules?: FormRules
}

export function useForm<T extends Record<string, any>>(options: UseFormOptions<T> = {}) {
  const { defaultValues, rules } = options

  const formRef = ref<FormInstance>()
  const formModel = reactive<T>({ ...defaultValues } as T)
  const formRules = ref<FormRules>(rules || {})
  const loading = ref(false)

  function setFormRef(el: FormInstance | undefined) {
    formRef.value = el
  }

  function setFormModel(values: Partial<T>) {
    Object.assign(formModel, values)
  }

  function resetForm() {
    formRef.value?.resetFields()
    if (defaultValues) {
      Object.assign(formModel, defaultValues)
    }
  }

  function clearValidate(props?: string | string[]) {
    formRef.value?.clearValidate(props)
  }

  async function validate(): Promise<boolean> {
    try {
      await formRef.value?.validate()
      return true
    } catch {
      return false
    }
  }

  async function handleSubmit<R = any>(
    submitFn: (values: T) => Promise<R>
  ): Promise<{ success: boolean; data?: R; error?: any }> {
    const isValid = await validate()
    if (!isValid) {
      return { success: false }
    }

    loading.value = true
    try {
      const data = await submitFn(formModel as T)
      return { success: true, data }
    } catch (error) {
      return { success: false, error }
    } finally {
      loading.value = false
    }
  }

  return {
    formRef,
    formModel,
    formRules,
    loading,
    setFormRef,
    setFormModel,
    resetForm,
    clearValidate,
    validate,
    handleSubmit
  }
}

export type UseFormReturn<T extends Record<string, any>> = ReturnType<typeof useForm<T>>

export default useForm
