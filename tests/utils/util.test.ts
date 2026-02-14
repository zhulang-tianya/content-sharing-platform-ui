import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  debounce,
  throttle,
  deepMerge,
  deepClone,
  formatFileSize,
  randomString,
  uuid,
  sleep
} from '@/utils/common/util'

describe('util 工具函数测试', () => {
  describe('debounce', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该延迟执行函数', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn()
      expect(fn).not.toHaveBeenCalled()

      vi.advanceTimersByTime(300)
      expect(fn).toHaveBeenCalledTimes(1)
    })

    it('应该只执行最后一次调用', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 300)

      debouncedFn('first')
      debouncedFn('second')
      debouncedFn('third')

      vi.advanceTimersByTime(300)
      expect(fn).toHaveBeenCalledTimes(1)
      expect(fn).toHaveBeenCalledWith('third')
    })
  })

  describe('throttle', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该限制函数执行频率', () => {
      const fn = vi.fn()
      const throttledFn = throttle(fn, 300)

      throttledFn('first')
      expect(fn).toHaveBeenCalledTimes(1)

      throttledFn('second')
      expect(fn).toHaveBeenCalledTimes(1)

      vi.advanceTimersByTime(300)
      throttledFn('third')
      expect(fn).toHaveBeenCalledTimes(2)
    })
  })

  describe('deepMerge', () => {
    it('应该深度合并对象', () => {
      const src = { a: 1, b: { c: 2 } }
      const target = { b: { d: 3 }, e: 4 }

      const result = deepMerge(src, target)

      expect(result).toEqual({
        a: 1,
        b: { c: 2, d: 3 },
        e: 4
      })
    })
  })

  describe('deepClone', () => {
    it('应该深度克隆对象', () => {
      const original = {
        a: 1,
        b: { c: 2 },
        d: [1, 2, 3]
      }

      const cloned = deepClone(original)

      expect(cloned).toEqual(original)
      expect(cloned).not.toBe(original)
      expect(cloned.b).not.toBe(original.b)
    })

    it('应该正确处理数组', () => {
      const original = [1, 2, 3]
      const cloned = deepClone(original)

      expect(cloned).toEqual(original)
    })
  })

  describe('formatFileSize', () => {
    it('应该正确格式化文件大小', () => {
      expect(formatFileSize(0)).toBe('0 B')
      expect(formatFileSize(1024)).toBe('1 KB')
      expect(formatFileSize(1024 * 1024)).toBe('1 MB')
      expect(formatFileSize(1024 * 1024 * 1024)).toBe('1 GB')
    })
  })

  describe('randomString', () => {
    it('应该生成指定长度的随机字符串', () => {
      const str = randomString(16)
      expect(str.length).toBe(16)
      expect(/^[A-Za-z0-9]+$/.test(str)).toBe(true)
    })

    it('应该使用默认长度', () => {
      const str = randomString()
      expect(str.length).toBe(32)
    })
  })

  describe('uuid', () => {
    it('应该生成有效的 UUID', () => {
      const id = uuid()
      expect(/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id)).toBe(true)
    })

    it('应该生成唯一的 UUID', () => {
      const id1 = uuid()
      const id2 = uuid()
      expect(id1).not.toBe(id2)
    })
  })

  describe('sleep', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该延迟指定时间', async () => {
      const promise = sleep(1000)
      vi.advanceTimersByTime(1000)
      await expect(promise).resolves.toBeUndefined()
    })
  })
})
