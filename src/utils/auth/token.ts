const TOKEN_KEY = 'ACCESS_TOKEN'
const REFRESH_TOKEN_KEY = 'REFRESH_TOKEN'

export function getToken(): string | null {
  return localStorage.getItem(TOKEN_KEY)
}

export function getRefreshToken(): string | null {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function setToken(token: string | { token: string; refreshToken: string }): void {
  if (typeof token === 'string') {
    localStorage.setItem(TOKEN_KEY, token)
  } else {
    localStorage.setItem(TOKEN_KEY, token.token)
    localStorage.setItem(REFRESH_TOKEN_KEY, token.refreshToken)
  }
}

export function removeToken(): void {
  localStorage.removeItem(TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
}

export function hasToken(): boolean {
  return !!getToken()
}
