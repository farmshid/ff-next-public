'use client'

import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'
import { Loader2 } from 'lucide-react'
import React from 'react'

interface ThemedButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'outline'
  className?: string
  loading?: boolean
}

export function ThemedButton({
  children,
  variant = 'primary',
  className,
  loading = false,
  disabled,
  ...props
}: ThemedButtonProps) {
  const { colors, mode } = useTheme()

  const baseStyles = {
    primary: {
      backgroundColor: colors.primary,
      color: mode === 'light' ? '#fff' : '#000',
      border: 'none',
      hoverBg: colors.secondary,
      hoverColor: mode === 'light' ? '#fff' : '#000',
    },
    secondary: {
      backgroundColor: colors.secondary,
      color: mode === 'light' ? '#fff' : '#000',
      border: 'none',
      hoverBg: colors.primary,
      hoverColor: mode === 'light' ? '#fff' : '#000',
    },
    outline: {
      backgroundColor: 'transparent',
      color: colors.primary,
      border: `2px solid ${colors.primary}`,
      hoverBg: colors.primary,
      hoverColor: mode === 'light' ? '#fff' : '#000',
    },
  }

  const style = baseStyles[variant]

  return (
   <button
  {...props}
  disabled={disabled || loading}
  className={cn(
    'px-2 py-1 rounded-md font-medium transition-colors duration-200 flex items-center justify-center gap-2',
    className,
    (disabled || loading) && 'opacity-60 cursor-not-allowed'
  )}
  style={{
    backgroundColor: style.backgroundColor,
    color: style.color,
    border: style.border,
  }}
  onMouseEnter={(e) => {
    if (!disabled && !loading) {
      e.currentTarget.style.backgroundColor = style.hoverBg
      e.currentTarget.style.color = style.hoverColor
    }
  }}
  onMouseLeave={(e) => {
    if (!disabled && !loading) {
      e.currentTarget.style.backgroundColor = style.backgroundColor
      e.currentTarget.style.color = style.color
    }
  }}
>
  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
  <span className="whitespace-nowrap">{children}</span>
</button>

  )
}
