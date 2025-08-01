'use client'

import { useTheme } from '@/context/ThemeContext';
import { ThemeSwitcher } from '@/components/theme/ThemeSwitcher';
import { LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';


export default function AdminHeader() {
  const { colors } = useTheme();
  const router = useRouter();

  const handleLogout = async () => {
  try {
    const res = await fetch('/api/logout', { method: 'POST' })
    if (res.ok) {
      router.push('/login')
    } else {
      alert('خطا در خروج')
    }
  } catch (error) {
    console.error(error)
    alert('مشکلی پیش آمده')
  }
  }

  return (
    <header
      className="px-6 py-3 flex items-center justify-between border-b"
      style={{ backgroundColor: colors.surface, color: colors.text }}
    >
      <span className="text-lg font-semibold">پنل مدیریت</span>
      <div className="flex items-center gap-4">
        <ThemeSwitcher />
        <button
          onClick={handleLogout}
          className="flex items-center gap-1 hover:underline text-sm"
        >
          <LogOut size={16} stroke={colors.text} />
          خروج
        </button>
      </div>
    </header>
  )

}
