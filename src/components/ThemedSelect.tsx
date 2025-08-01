'use client'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useTheme } from '@/context/ThemeContext'
import { cn } from '@/lib/utils'

interface ThemedSelectProps {
  value: string
  onChange: (value: string) => void
  options: { label: string; value: string }[]
  placeholder?: string
  label?: string
  error?: string
  className?: string
}

export function ThemedSelect({
  value,
  onChange,
  options,
  placeholder = 'انتخاب کنید',
  label,
  error,
  className,
}: ThemedSelectProps) {
  const { colors, mode } = useTheme()

  const backgroundColor = colors.background
  const textColor = colors.text
  const borderColor = error ? '#DC2626' : colors.primary // قرمز برای ارور
  const hoverBgColor = mode === 'light' ? colors.secondary : colors.primary
  const hoverTextColor = mode === 'light' ? colors.text : colors.background

  return (
    <div className="space-y-1 w-full">
      {label && (
        <label className="text-sm font-medium" style={{ color: textColor }}>
          {label}
        </label>
      )}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          className={cn(
            'w-full border rounded-md px-3 py-2 text-sm',
            className,
            error && 'border-red-600'
          )}
          style={{
            backgroundColor,
            color: textColor,
            borderColor,
          }}
        >
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>

        <SelectContent
          className="border-none"
          style={{
            backgroundColor,
            color: textColor,
          }}
        >
          {options.map((option) => (
            <SelectItem
              key={option.value}
              value={option.value}
              style={{
                backgroundColor,
                color: textColor,
              }}
              className="cursor-pointer"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = hoverBgColor
                ;(e.currentTarget as HTMLElement).style.color = hoverTextColor
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.backgroundColor = backgroundColor
                ;(e.currentTarget as HTMLElement).style.color = textColor
              }}
            >
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
