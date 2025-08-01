'use client'

import { useState, useRef, useEffect } from 'react'
import { Menu } from 'lucide-react'
import Link from 'next/link'
import { useTheme } from '@/context/ThemeContext'

export function UserMenu({ user }: { user: { name: string } }) {
  const [open, setOpen] = useState(false)
  const { colors } = useTheme()
  const menuRef = useRef<HTMLDivElement>(null)

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    if (open) {
      document.addEventListener('mousedown', handleClickOutside)
    } else {
      document.removeEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [open])

  return (
    <div className="relative" ref={menuRef}>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-2 text-sm">
        <span>{user.name}</span>
        <Menu className="w-4 h-4" />
      </button>

      {open && (
        <div
          className="absolute right-0 mt-2 w-40 border rounded shadow-md z-10"
          style={{
            backgroundColor: colors.background,
            color: colors.text,
            borderColor: colors.primary,
          }}
        >
          <Link
            href="/user/dashboard"
            className="block px-4 py-2 text-sm"
            style={{
              backgroundColor: colors.background,
              color: colors.text,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = colors.secondary
              e.currentTarget.style.color = colors.background
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = colors.background
              e.currentTarget.style.color = colors.text
            }}
          >
            داشبورد
          </Link>

          <form action="/auth/logout" method="POST">
            <button
              className="w-full text-right px-4 py-2 text-sm"
              style={{
                backgroundColor: colors.background,
                color: colors.text,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = colors.secondary
                e.currentTarget.style.color = colors.background
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = colors.background
                e.currentTarget.style.color = colors.text
              }}
            >
              خروج
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
