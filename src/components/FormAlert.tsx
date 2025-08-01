'use client'

import { AlertTriangle, CheckCircle2, Info, X, XCircle } from 'lucide-react'
import { useState } from 'react'
import clsx from 'clsx'

type Variant = 'error' | 'success' | 'info' | 'warning'

interface FormAlertProps {
  message: string | string[]
  variant?: Variant
  closable?: boolean
  className?: string
}

export function FormAlert({
  message,
  variant = 'error',
  closable = false,
  className = '',
}: FormAlertProps) {
  const [visible, setVisible] = useState(true)
  const messages = Array.isArray(message) ? message : [message]

  if (!visible) return null

  const variants = {
    error: {
      bg: 'bg-red-50 dark:bg-red-900/40',
      text: 'text-red-800 dark:text-red-100',
      border: 'border-red-300 dark:border-red-700',
      icon: <XCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />,
    },
    success: {
      bg: 'bg-green-50 dark:bg-green-900/30',
      text: 'text-green-800 dark:text-green-100',
      border: 'border-green-300 dark:border-green-700',
      icon: <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />,
    },
    info: {
      bg: 'bg-blue-50 dark:bg-blue-900/30',
      text: 'text-blue-800 dark:text-blue-100',
      border: 'border-blue-300 dark:border-blue-700',
      icon: <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />,
    },
    warning: {
      bg: 'bg-yellow-50 dark:bg-yellow-900/40',
      text: 'text-yellow-800 dark:text-yellow-100',
      border: 'border-yellow-300 dark:border-yellow-700',
      icon: <AlertTriangle className="w-4 h-4 mt-0.5 flex-shrink-0" />,
    },
  }

  const current = variants[variant]

  return (
    <div
      className={clsx(
        'rounded-xl px-4 py-3 text-sm shadow-sm space-y-1 flex flex-col relative',
        current.bg,
        current.text,
        current.border,
        'border',
        className
      )}
    >
      <div className="flex items-start gap-2">
        {current.icon}
        <div className="space-y-1 flex-1">
          {messages.map((msg, i) => (
            <p key={i}>{msg}</p>
          ))}
        </div>

        {closable && (
          <button
            onClick={() => setVisible(false)}
            className={clsx(
              'absolute top-2 end-2 hover:opacity-80',
              current.text
            )}
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}
