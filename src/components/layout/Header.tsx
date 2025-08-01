'use client';
// export const runtime = 'nodejs';

import Link from 'next/link'
// import { getCurrentUser } from '@/lib/auth'
import { UserMenu } from './UserMenu'
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher'
import { MenuButton } from './MenuButton'

import { normalizeTheme } from '@/lib/normalizeTheme'
import { cookies } from 'next/headers'
import { Mode, Theme } from '@/types/theme'
import { SupportPhoneBox } from './SupportPhoneBox'
import { getLocale } from 'next-intl/server'
import { useAuthStore } from '@/stores/useAuthStore';
import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';

type Props = {
  initialTheme: Theme
  initialMode: Mode
}

export default  function Header({ initialTheme, initialMode }: Props) {
  // const user = await getCurrentUser();
    const { user, loading, fetchCurrentUser } = useAuthStore();
   const [hydrated, setHydrated] = useState(false)
  const lang = useLocale()
   const colors = normalizeTheme(initialTheme, initialMode)

  
   useEffect(() => {
    fetchCurrentUser()
    setHydrated(true)
  }, [fetchCurrentUser])

  if (!hydrated || loading) return <div>در حال بررسی وضعیت...</div>


//    const cookieStore =await cookies();
//   const theme = (cookieStore.get('theme')?.value || 'blue') as Theme
//   const mode = (cookieStore.get('mode')?.value || 'light') as  Mode
//   const colors = normalizeTheme(theme, mode)
// const lang=await getLocale();
  return (
    <header className="sticky top-0 z-50  backdrop-blur border-b transition-all duration-300 " style={{
          backgroundColor: colors.background,
          color: colors.text,
        }}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center header-inner">
        {/* لوگو و منوی موبایل */}
        <div className="flex items-center gap-4">
          <Link href="/" className="text-xl font-bold">لوگوی ما</Link>
          <div className="md:hidden">
          
            <MenuButton user={user} />
         
          </div>
        </div>

        {/* منو دسکتاپ */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link href="/about" className="hover:underline">درباره ما</Link>
          <Link href="/services" className="hover:underline">خدمات</Link>
          <Link href="/contact" className="hover:underline">تماس با ما</Link>
        </nav>

        {/* سمت راست */}
        <div className="hidden md:flex items-center gap-4 text-sm">
          <ThemeSwitcher />
          <SupportPhoneBox location='mobile'  />
          {user ? (
            <UserMenu user={user} />
          ) : (
            <Link href={`/${lang}/auth/login`} className="  px-3 py-1 rounded hover:opacity-90">
              ورود / ثبت‌نام
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
