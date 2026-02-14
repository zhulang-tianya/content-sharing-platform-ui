import { getToken, setToken, removeToken, hasToken } from './token'

export { getToken, setToken, removeToken, hasToken }

export function isAuthenticated(): boolean {
  return hasToken()
}

export function clearAuth(): void {
  removeToken()
  localStorage.clear()
  sessionStorage.clear()
}
