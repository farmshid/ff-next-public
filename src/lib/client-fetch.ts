// lib/client-fetch.ts
'use client'

import { ACCESS_TOKEN_COOKIE_NAME, BACKEND_BASE_URL } from '@/lib/constants'
import { getClientCookies } from './getClientCookies'


// تابع اصلی fetch سمت کلاینت
export async function clientFetch<T>(
  path: string,
  options?: RequestInit,
  locale: string = 'fa'
): Promise<T> {
  const cookies = getClientCookies()
  const accessToken = cookies[ACCESS_TOKEN_COOKIE_NAME]

 
  const headers: Record<string, string> = {
  ...(options?.headers as Record<string, string>),
  'Content-Type': 'application/json',
};

  if (accessToken) {
    headers['Authorization'] = `Bearer ${accessToken}`
  }

  const url = `${BACKEND_BASE_URL}${path}`

  const response = await fetch(url, {
    ...options,
    headers,
  })

  const text = await response.text()
  let json: any = {}
  try {
    json = text ? JSON.parse(text) : {}
  } catch (_) {
    json = {}
  }

  if (!response.ok) {
    const message = json?.message || `خطای API با وضعیت ${response.status}`
    throw new Error(message)
  }

  return json as T
}
