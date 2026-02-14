import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import {
  formatDate,
  formatToDate,
  formatToDateTime,
  getRelativeTime,
  isToday,
  isYesterday,
  addDays,
  subtractDays,
  diffDays,
  diffHours,
  diffMinutes
} from '@/utils/date'

describe('date 日期工具函数测试', () => {
  describe('formatDate', () => {
    it('应该正确格式化日期', () => {
      const date = new Date('2024-01-15 10:30:00')
      expect(formatDate(date, 'YYYY-MM-DD')).toBe('2024-01-15')
      expect(formatDate(date, 'YYYY-MM-DD HH:mm:ss')).toBe('2024-01-15 10:30:00')
      expect(formatDate(date, 'HH:mm:ss')).toBe('10:30:00')
    })
  })

  describe('formatToDate', () => {
    it('应该格式化为日期字符串', () => {
      const date = new Date('2024-01-15 10:30:00')
      expect(formatToDate(date)).toBe('2024-01-15')
    })
  })

  describe('formatToDateTime', () => {
    it('应该格式化为日期时间字符串', () => {
      const date = new Date('2024-01-15 10:30:00')
      expect(formatToDateTime(date)).toBe('2024-01-15 10:30:00')
    })
  })

  describe('getRelativeTime', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2024-01-15 12:00:00'))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该返回相对时间', () => {
      expect(getRelativeTime(new Date('2024-01-15 11:30:00'))).toContain('分钟前')
      expect(getRelativeTime(new Date('2024-01-15 10:00:00'))).toContain('小时前')
      expect(getRelativeTime(new Date('2024-01-14 12:00:00'))).toContain('天前')
    })
  })

  describe('isToday', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2024-01-15'))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该判断是否是今天', () => {
      expect(isToday(new Date('2024-01-15'))).toBe(true)
      expect(isToday(new Date('2024-01-14'))).toBe(false)
      expect(isToday(new Date('2024-01-16'))).toBe(false)
    })
  })

  describe('isYesterday', () => {
    beforeEach(() => {
      vi.useFakeTimers()
      vi.setSystemTime(new Date('2024-01-15'))
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('应该判断是否是昨天', () => {
      expect(isYesterday(new Date('2024-01-14'))).toBe(true)
      expect(isYesterday(new Date('2024-01-15'))).toBe(false)
      expect(isYesterday(new Date('2024-01-13'))).toBe(false)
    })
  })

  describe('addDays', () => {
    it('应该添加天数', () => {
      const date = new Date('2024-01-15')
      const result = addDays(date, 5)
      expect(formatToDate(result)).toBe('2024-01-20')
    })
  })

  describe('subtractDays', () => {
    it('应该减去天数', () => {
      const date = new Date('2024-01-15')
      const result = subtractDays(date, 5)
      expect(formatToDate(result)).toBe('2024-01-10')
    })
  })

  describe('diffDays', () => {
    it('应该计算天数差', () => {
      const date1 = new Date('2024-01-15')
      const date2 = new Date('2024-01-10')
      expect(diffDays(date1, date2)).toBe(5)
    })
  })

  describe('diffHours', () => {
    it('应该计算小时差', () => {
      const date1 = new Date('2024-01-15 12:00:00')
      const date2 = new Date('2024-01-15 06:00:00')
      expect(diffHours(date1, date2)).toBe(6)
    })
  })

  describe('diffMinutes', () => {
    it('应该计算分钟差', () => {
      const date1 = new Date('2024-01-15 12:30:00')
      const date2 = new Date('2024-01-15 12:00:00')
      expect(diffMinutes(date1, date2)).toBe(30)
    })
  })
})
