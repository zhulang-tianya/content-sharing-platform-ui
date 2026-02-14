import { describe, it, expect } from 'vitest'
import { useLoading } from '@/composables/useLoading'

describe('useLoading 组合式函数测试', () => {
  describe('loading 状态', () => {
    it('应该有默认值 false', () => {
      const { loading } = useLoading()
      expect(loading.value).toBe(false)
    })

    it('应该接受初始值', () => {
      const { loading } = useLoading(true)
      expect(loading.value).toBe(true)
    })
  })

  describe('setLoading', () => {
    it('应该设置 loading 状态', () => {
      const { loading, setLoading } = useLoading()

      setLoading(true)
      expect(loading.value).toBe(true)

      setLoading(false)
      expect(loading.value).toBe(false)
    })
  })

  describe('startLoading', () => {
    it('应该开始 loading', () => {
      const { loading, startLoading } = useLoading()

      startLoading()
      expect(loading.value).toBe(true)
    })
  })

  describe('stopLoading', () => {
    it('应该停止 loading', () => {
      const { loading, startLoading, stopLoading } = useLoading()

      startLoading()
      expect(loading.value).toBe(true)

      stopLoading()
      expect(loading.value).toBe(false)
    })
  })

  describe('withLoading', () => {
    it('应该在异步函数执行期间显示 loading', async () => {
      const { loading, withLoading } = useLoading()

      const asyncFn = async () => {
        await new Promise((resolve) => setTimeout(resolve, 100))
        return 'result'
      }

      const wrappedFn = withLoading(asyncFn)

      expect(loading.value).toBe(false)

      const promise = wrappedFn()
      expect(loading.value).toBe(true)

      const result = await promise
      expect(loading.value).toBe(false)
      expect(result).toBe('result')
    })
  })
})
