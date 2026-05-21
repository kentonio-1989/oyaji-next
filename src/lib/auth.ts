export const PASSWORD_HASH = 'ef92b778bafe771207a01b9b8c9086e5d8ecf20b78e8a43a31a12ca0cf2de0b0'
// Initial password: oyaji2025 — change before deployment!

export const AUTH_KEY   = 'oyaji_auth'
export const AUTH_VALUE = 'member_authenticated'

export async function hashPassword(password: string): Promise<string> {
  const encoder = new TextEncoder()
  const data = encoder.encode(password)
  const buffer = await crypto.subtle.digest('SHA-256', data)
  return Array.from(new Uint8Array(buffer))
    .map(b => b.toString(16).padStart(2, '0'))
    .join('')
}

export async function login(password: string): Promise<boolean> {
  const hash = await hashPassword(password)
  if (hash === PASSWORD_HASH) {
    sessionStorage.setItem(AUTH_KEY, AUTH_VALUE)
    return true
  }
  return false
}

export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') return false
  return sessionStorage.getItem(AUTH_KEY) === AUTH_VALUE
}

export function logout(): void {
  sessionStorage.removeItem(AUTH_KEY)
}
