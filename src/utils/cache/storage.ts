import type { Nullable } from '@/types/global'

const cacheKey = 'content-sharing-platform'

export function setCache(key: string, value: any, expire?: number) {
  const data = {
    value,
    expire: expire ? Date.now() + expire * 1000 : null
  }
  localStorage.setItem(`${cacheKey}-${key}`, JSON.stringify(data))
}

export function getCache<T = any>(key: string): Nullable<T> {
  const dataStr = localStorage.getItem(`${cacheKey}-${key}`)
  if (!dataStr) return null

  try {
    const data = JSON.parse(dataStr)
    if (data.expire && Date.now() > data.expire) {
      removeCache(key)
      return null
    }
    return data.value as T
  } catch {
    return null
  }
}

export function removeCache(key: string) {
  localStorage.removeItem(`${cacheKey}-${key}`)
}

export function clearCache() {
  const keys = Object.keys(localStorage)
  keys.forEach((key) => {
    if (key.startsWith(cacheKey)) {
      localStorage.removeItem(key)
    }
  })
}

export function setSession(key: string, value: any) {
  sessionStorage.setItem(`${cacheKey}-${key}`, JSON.stringify(value))
}

export function getSession<T = any>(key: string): Nullable<T> {
  const dataStr = sessionStorage.getItem(`${cacheKey}-${key}`)
  if (!dataStr) return null

  try {
    return JSON.parse(dataStr) as T
  } catch {
    return null
  }
}

export function removeSession(key: string) {
  sessionStorage.removeItem(`${cacheKey}-${key}`)
}

export function clearSession() {
  const keys = Object.keys(sessionStorage)
  keys.forEach((key) => {
    if (key.startsWith(cacheKey)) {
      sessionStorage.removeItem(key)
    }
  })
}
