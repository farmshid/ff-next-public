export const runtime = 'nodejs';

import { NextRequest, NextResponse } from 'next/server';
import { getCurrentUser } from './lib/auth';

const locales = ['fa','en'];
const defaultLocale = 'fa';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/fonts') ||   // این خط مهمه
    pathname.startsWith('/favicon.ico')  // مثلا این هم اضافه کن
  ) {
    return NextResponse.next();
  }

  const pathnameIsMissingLocale = locales.every(
    (locale) => !pathname.startsWith(`/${locale}`)
  );

  if (pathnameIsMissingLocale) {
    const url = request.nextUrl.clone();
    url.pathname = `/${defaultLocale}${pathname}`;
    return NextResponse.redirect(url);
  }

  
   // ✅ مسیر admin هست؟ بررسی کوکی برای احراز هویت
  const isAdminPath = pathname.match(/^\/(fa|en)\/admin(\/|$)/);
  const isUserPath = pathname.match(/^\/(fa|en)\/user(\/|$)/);

   const token = request.cookies.get('accessToken')?.value;

  let user = null;
  if (token) {
    const decoded = decodeJwt(token);
    if (decoded && decoded.exp && decoded.exp * 1000 > Date.now()) {
      user = decoded;
    }
  }

  if (!user) {
    const locale = pathname.split('/')[1] || defaultLocale;

    if (isAdminPath) {
      const loginUrl = new URL(`/${locale}/auth/admin/login`, request.url);
      loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    } else if (isUserPath) {
      const loginUrl = new URL(`/${locale}/auth/login`, request.url);
      loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }
  }
  
//   const currentUser=  await getCurrentUser();
//   if(!currentUser)
//   {
// if (isAdminPath) {
//     const locale = pathname.split('/')[1] || defaultLocale
//     const loginUrl = new URL(`/${locale}/auth/admin/login`, request.url)
//     loginUrl.searchParams.set('redirect', request.nextUrl.pathname) // اختیاری: برگشت بعد از لاگین
//     return NextResponse.redirect(loginUrl)
//   }else if(isUserPath) {
//     console.log('inja');
//     const locale = pathname.split('/')[1] || defaultLocale
//     const loginUrl = new URL(`/${locale}/auth/login`, request.url)
//     loginUrl.searchParams.set('redirect', request.nextUrl.pathname) // اختیاری: برگشت بعد از لاگین
//     return NextResponse.redirect(loginUrl)
//   }
// }
  

  return NextResponse.next();
}

function decodeJwt(token: string): { exp?: number, [key: string]: any } | null {
  try {
    const payload = token.split('.')[1];
    const decoded = JSON.parse(Buffer.from(payload, 'base64').toString());
    return decoded;
  } catch {
    return null;
  }
}