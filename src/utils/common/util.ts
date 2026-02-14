import { ref, watch, unref } from 'vue'
import { isObject, isArray } from './is'
import type {
  TargetContext,
  Recordable,
  TimeoutHandle,
  Fn,
  FnWithStop,
  ComponentRef
} from '@/types/global'

export function openWindow(
  url: string,
  opt?: {
    target?: TargetContext
    noopener?: boolean
    noreferrer?: boolean
  }
) {
  const { target = '__blank', noopener = true, noreferrer = true } = opt || {}
  const feature: string[] = []

  if (noopener) feature.push('noopener=yes')
  if (noreferrer) feature.push('noreferrer=yes')

  window.open(url, target, feature.join(','))
}

export function getDynamicProps<T extends Record<string, unknown>>(props: T): Partial<T> {
  const ret: Recordable = {}

  Object.keys(props).map(key => {
    ret[key] = unref(props[key])
  })

  return ret as Partial<T>
}

export function deepMerge<T extends Record<string, any>>(src: T = {} as T, target: T = {} as T): T {
  const result = { ...src } as Record<string, any>
  for (const key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key)) {
      result[key] =
        isObject(result[key]) && isObject(target[key])
          ? deepMerge(result[key], target[key])
          : target[key]
    }
  }
  return result as T
}

export function deepClone<T>(source: T): T {
  if (!source || !isObject(source)) {
    return source
  }

  if (isArray(source)) {
    return source.map(item => deepClone(item)) as T
  }

  const target: Recordable = {}
  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (isObject(source[key])) {
        target[key] = deepClone(source[key])
      } else {
        target[key] = source[key]
      }
    }
  }
  return target as T
}

export function debounce<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): (...args: Parameters<T>) => ReturnType<T> | void {
  let timer: TimeoutHandle | null = null

  return function (this: any, ...args: Parameters<T>) {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn.apply(this, args)
      timer = null
    }, delay)
  }
}

export function throttle<T extends (...args: any[]) => any>(
  fn: T,
  delay: number = 300
): (...args: Parameters<T>) => ReturnType<T> | void {
  let lastTime = 0

  return function (this: any, ...args: Parameters<T>) {
    const now = Date.now()
    if (now - lastTime >= delay) {
      fn.apply(this, args)
      lastTime = now
    }
  }
}

export function formatFileSize(size: number): string {
  if (size === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB']
  const i = Math.floor(Math.log(size) / Math.log(k))
  return parseFloat((size / Math.pow(k, i)).toPrecision(3)) + ' ' + sizes[i]
}

export function randomString(length: number = 32): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  let result = ''
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

export function uuid(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

export function sleep(timeout: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, timeout)
  })
}

export function useTimeoutFn(handle: Fn, wait: number, immediate = false): FnWithStop {
  const readyRef = ref(false)

  let timer: TimeoutHandle | null = null

  function clear() {
    if (timer) clearTimeout(timer)
    timer = null
  }

  function start() {
    clear()
    readyRef.value = false
    timer = setTimeout(() => {
      readyRef.value = true
      handle()
    }, wait)
  }

  function stop() {
    clear()
  }

  if (immediate) {
    start()
  }

  const stopWatch = watch(
    () => unref(wait),
    () => {
      start()
    }
  )

  function stopAll() {
    stop()
    stopWatch()
  }

  const result = () => stopAll()
  result.stop = stopAll
  return result
}

export function useRefs<T = any>(): {
  refs: import('vue').Ref<T[]>
  setRefs: (index: number) => (el: Element | ComponentRef | null) => void
} {
  const refs = ref([]) as import('vue').Ref<T[]>

  const setRefs = (index: number) => (el: Element | ComponentRef | null) => {
    if (el) {
      refs.value[index] = el as T
    }
  }

  return { refs, setRefs }
}
