'use client'

import { useEffect } from 'react'
import { X } from 'lucide-react'

type ToastProps = {
  message: string
  type?: 'error' | 'success' | 'info'
  duration?: number
  onClose: () => void
}

const colors = {
  error: {
    bg: 'bg-red-100 dark:bg-red-800',
    text: 'text-red-800 dark:text-red-100',
    border: 'border-red-300 dark:border-red-600',
  },
  success: {
    bg: 'bg-green-100 dark:bg-green-800',
    text: 'text-green-800 dark:text-green-100',
    border: 'border-green-300 dark:border-green-600',
  },
  info: {
    bg: 'bg-blue-100 dark:bg-blue-800',
    text: 'text-blue-800 dark:text-blue-100',
    border: 'border-blue-300 dark:border-blue-600',
  },
}

export function Toast({
  message,
  type = 'info',
  duration = 5000,
  onClose,
}: ToastProps) {
  useEffect(() => {
    const timer = setTimeout(() => onClose(), duration)
    return () => clearTimeout(timer)
  }, [duration, onClose])

  const color = colors[type]

  return (
    <div
      className={`
        fixed bottom-6 left-1/2 -translate-x-1/2 z-50
        px-4 py-3 rounded-md shadow-lg border
        flex items-center gap-3
        ${color.bg} ${color.text} ${color.border}
        transition-opacity duration-300
      `}
    >
      <span className="text-sm font-medium">{message}</span>
      <button onClick={onClose} className="ml-auto hover:opacity-70">
        <X className="w-4 h-4" />
      </button>
    </div>
  )
}
