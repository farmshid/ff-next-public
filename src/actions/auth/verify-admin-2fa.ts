'use server'

import { ACCESS_TOKEN_COOKIE_NAME, REFRESH_TOKEN_COOKIE_NAME } from '@/lib/constants'
import { cookies } from 'next/headers'

export async function verify2faAdmin(data: {
  code: string
  tempToken: string
}) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/admin/verify-2fa`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${data.tempToken}`,
    },
    body: JSON.stringify({ code: data.code }),
  })

  if (!res.ok) {
    const err = await res.json()
    throw new Error(err.message ?? '2FA verification failed')
  }

  const json = await res.json();

  (await cookies()).set(ACCESS_TOKEN_COOKIE_NAME, json.accessToken, { httpOnly: true });
  (await cookies()).set(REFRESH_TOKEN_COOKIE_NAME, json.refreshToken, { httpOnly: true });

  return { success: true }
}
