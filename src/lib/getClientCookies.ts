'use client'

export function getClientCookies(): Record<string, string> {
  if (typeof document === 'undefined') return {}

  const cookieObject: Record<string, string> = {}

  document.cookie.split(';').forEach(cookie => {
    const [rawKey, ...rawValue] = cookie.split('=')
    const key = rawKey?.trim()
    const value = rawValue.join('=').trim()
    if (key) {
      cookieObject[key] = decodeURIComponent(value)
    }
  })

  return cookieObject
}
