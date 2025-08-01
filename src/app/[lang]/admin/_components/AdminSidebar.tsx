'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/context/ThemeContext';
import { Home, Settings, Users } from 'lucide-react';

const navItems = [
  { href: '/admin/dashboard', label: 'داشبورد', icon: <Home size={18} /> },
  { href: '/admin/app-settings', label: 'تنظیمات اپ', icon: <Settings size={18} /> },
  { href: '/admin/users', label: 'کاربران', icon: <Users size={18} /> },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const { colors } = useTheme();

  const isActive = (href: string) => pathname.startsWith(href);

  return (
    <aside
      className="w-64 p-4 border-l flex flex-col"
      style={{ backgroundColor: colors.surface, color: colors.text }}
    >
      <div className="mb-6 text-xl font-bold">🛠️ مدیریت</div>

      <nav className="space-y-2 flex-1">
        {navItems.map(({ href, label, icon }) => (
          <Link
            key={href}
            href={href}
            className="flex items-center gap-2 px-3 py-2 rounded-lg transition-all"
            style={{
              backgroundColor: isActive(href) ? colors.accent : 'transparent',
              color: isActive(href) ? '#fff' : colors.text,
            }}
          >
            {icon}
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      <div className="text-sm opacity-60 mt-auto">نسخه 1.0.0</div>
    </aside>
  );
}
