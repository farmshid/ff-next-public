'use client'

import { useTheme } from '@/context/ThemeContext'

export default function AdminFooter() {
  const { colors } = useTheme()

  return (
    <footer
      className="px-6 py-3 text-center text-sm border-t"
      style={{ backgroundColor: colors.surface, color: colors.text }}
    >
      © {new Date().getFullYear()} کلیه حقوق محفوظ است. توسعه یافته با ❤️
    </footer>
  )
}
