// src/lib/auth.ts
export const runtime = 'nodejs'


import { cookies } from 'next/headers';
import jwt from 'jsonwebtoken';
import { User } from '@/types/user';
import { ACCESS_TOKEN_COOKIE_NAME } from './constants';
import { refreshAccessToken } from './api-client';

const JWT_SECRET = process.env.JWT_SECRET!; // حتماً در .env تعریف کن

export async function isUserAuthenticated():Promise< boolean> {
  const cookieStore =await cookies()
  const token = cookieStore.get('accessToken')
  return !!token
}


export async function getCurrentUser():Promise<User | null> {
     const cookieStore =await cookies()
  const token = cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value
  if (!token) return null

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as User
    return decoded
  } catch (err: any) {
    if (err.name === 'TokenExpiredError') {
      const refreshed = await refreshAccessToken()
      if (refreshed) {
         const newTokenStore =await cookies()
        const newToken = newTokenStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value
        if (newToken) {
          try {
            const decoded = jwt.verify(newToken, JWT_SECRET) as User
            return decoded
          } catch {
            return null
          }
        }
      }
    }
    return null
  }
}

