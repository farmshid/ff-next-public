'use client'

import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

interface ThemedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  className?: string
}

export function ThemedInput({
  label,
  error,
  className,
  ...props
}: ThemedInputProps) {
  const { colors, mode } = useTheme()

  return (
    <div className={cn('flex flex-col', className)}>
      {label && (
        <label
          className="mb-1 font-medium"
          style={{ color: colors.text }}
          htmlFor={props.id}
        >
          {label}
        </label>
      )}
      <input
        {...props}
        className={cn(
          'px-3 py-2 rounded-md border transition-colors duration-200 focus:outline-none focus:ring-2',
          error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500',
        )}
        style={{
          backgroundColor: colors.background,
          color: colors.text,
          borderColor: error ? '#ef4444' : '#d1d5db',
        }}
      />
      {error && (
        <span className="mt-1 text-sm text-red-600">{error}</span>
      )}
    </div>
  )
}
