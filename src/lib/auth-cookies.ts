// مسیر: src/lib/auth-cookies.ts

'use server';

import { cookies } from 'next/headers';
import { ACCESS_TOKEN_COOKIE_NAME, REFRESH_TOKEN_COOKIE_NAME } from './constants';

export async function setAuthCookies(
  accessToken: string,
  refreshToken: string,
  refreshTokenExpirySeconds: number
) {
  const cookieStore =await cookies();

  cookieStore.set(ACCESS_TOKEN_COOKIE_NAME, accessToken, {
    httpOnly: true,
    secure: true,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 15, // مثلا ۱۵ دقیقه
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE_NAME, refreshToken, {
    httpOnly: true,
    secure: true,
    path: '/',
    sameSite: 'lax',
    maxAge: refreshTokenExpirySeconds,
  });
}
