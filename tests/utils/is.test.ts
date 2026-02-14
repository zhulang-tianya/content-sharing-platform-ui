import { describe, it, expect } from 'vitest'
import {
  is,
  isDef,
  isUnDef,
  isObject,
  isEmpty,
  isDate,
  isNull,
  isNumber,
  isString,
  isFunction,
  isBoolean,
  isArray,
  isUrl,
  isHexColor
} from '@/utils/common/is'

describe('is 工具函数测试', () => {
  describe('is', () => {
    it('应该正确判断类型', () => {
      expect(is('hello', 'String')).toBe(true)
      expect(is(123, 'Number')).toBe(true)
      expect(is({}, 'Object')).toBe(true)
      expect(is([], 'Array')).toBe(true)
    })
  })

  describe('isDef', () => {
    it('应该正确判断已定义的值', () => {
      expect(isDef('hello')).toBe(true)
      expect(isDef(0)).toBe(true)
      expect(isDef('')).toBe(true)
      expect(isDef(null)).toBe(true)
      expect(isDef(undefined)).toBe(false)
    })
  })

  describe('isUnDef', () => {
    it('应该正确判断未定义的值', () => {
      expect(isUnDef(undefined)).toBe(true)
      expect(isUnDef('hello')).toBe(false)
      expect(isUnDef(null)).toBe(false)
    })
  })

  describe('isObject', () => {
    it('应该正确判断对象', () => {
      expect(isObject({})).toBe(true)
      expect(isObject({ a: 1 })).toBe(true)
      expect(isObject(null)).toBe(false)
      expect(isObject([])).toBe(false)
      expect(isObject('string')).toBe(false)
    })
  })

  describe('isEmpty', () => {
    it('应该正确判断空值', () => {
      expect(isEmpty(null)).toBe(true)
      expect(isEmpty(undefined)).toBe(true)
      expect(isEmpty('')).toBe(true)
      expect(isEmpty([])).toBe(true)
      expect(isEmpty({})).toBe(true)
      expect(isEmpty('hello')).toBe(false)
      expect(isEmpty([1])).toBe(false)
      expect(isEmpty({ a: 1 })).toBe(false)
    })
  })

  describe('isDate', () => {
    it('应该正确判断日期', () => {
      expect(isDate(new Date())).toBe(true)
      expect(isDate('2024-01-01')).toBe(false)
      expect(isDate(123456789)).toBe(false)
    })
  })

  describe('isNull', () => {
    it('应该正确判断 null', () => {
      expect(isNull(null)).toBe(true)
      expect(isNull(undefined)).toBe(false)
      expect(isNull('')).toBe(false)
    })
  })

  describe('isNumber', () => {
    it('应该正确判断数字', () => {
      expect(isNumber(123)).toBe(true)
      expect(isNumber(0)).toBe(true)
      expect(isNumber(NaN)).toBe(true)
      expect(isNumber('123')).toBe(false)
    })
  })

  describe('isString', () => {
    it('应该正确判断字符串', () => {
      expect(isString('hello')).toBe(true)
      expect(isString('')).toBe(true)
      expect(isString(123)).toBe(false)
    })
  })

  describe('isFunction', () => {
    it('应该正确判断函数', () => {
      expect(isFunction(() => {})).toBe(true)
      expect(isFunction(function () {})).toBe(true)
      expect(isFunction('function')).toBe(false)
    })
  })

  describe('isBoolean', () => {
    it('应该正确判断布尔值', () => {
      expect(isBoolean(true)).toBe(true)
      expect(isBoolean(false)).toBe(true)
      expect(isBoolean(1)).toBe(false)
      expect(isBoolean('true')).toBe(false)
    })
  })

  describe('isArray', () => {
    it('应该正确判断数组', () => {
      expect(isArray([])).toBe(true)
      expect(isArray([1, 2, 3])).toBe(true)
      expect(isArray({})).toBe(false)
      expect(isArray('array')).toBe(false)
    })
  })

  describe('isUrl', () => {
    it('应该正确判断 URL', () => {
      expect(isUrl('https://example.com')).toBe(true)
      expect(isUrl('http://localhost:3000')).toBe(true)
      expect(isUrl('/api/users')).toBe(false)
      expect(isUrl('example.com')).toBe(false)
    })
  })

  describe('isHexColor', () => {
    it('应该正确判断十六进制颜色', () => {
      expect(isHexColor('#fff')).toBe(true)
      expect(isHexColor('#ffffff')).toBe(true)
      expect(isHexColor('#000000')).toBe(true)
      expect(isHexColor('ffffff')).toBe(false)
      expect(isHexColor('rgb(255, 255, 255)')).toBe(false)
    })
  })
})
