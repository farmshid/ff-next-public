'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X, Phone,UserCircle } from 'lucide-react'
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher'
import { UserMenu } from './UserMenu'
import { SupportPhoneBox } from './SupportPhoneBox'
import { useLocale } from 'next-intl'

interface Props {
  user: any
}

export function MenuButton({ user }: Props) {
  const [open, setOpen] = useState(false);
  const lang=useLocale();

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="p-2 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-52 rounded-md shadow-lg bg-white dark:bg-zinc-800 z-50 border text-sm">
          <div className="p-3 space-y-2">
            <Link href="/about" className="block hover:underline" onClick={() => setOpen(false)}>درباره ما</Link>
            <Link href="/services" className="block hover:underline" onClick={() => setOpen(false)}>خدمات</Link>
            <Link href="/contact" className="block hover:underline" onClick={() => setOpen(false)}>تماس با ما</Link>

            <div className="border-t pt-2 mt-2">
              <ThemeSwitcher />
            </div>
            <SupportPhoneBox location='mobile' className="border-t pt-2 mt-2  md:hidden" />

           
            <div className="border-t pt-2 mt-2">
              {user!=null || user != undefined ? (
                <UserMenu user={user} />
              ) : (
                <Link href={`/${lang}/auth/login`} className="block text-center  py-1 rounded" onClick={() => setOpen(false)}>
                  ورود / ثبت‌نام
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
