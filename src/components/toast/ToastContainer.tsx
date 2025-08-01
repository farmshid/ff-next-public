'use client'

import { useToast } from './ToastContext'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'

const toastStyles = {
  success: 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
  error: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100',
  info: 'bg-blue-100 text-blue-800 dark:bg-blue-800 dark:text-blue-100',
}

export function ToastContainer() {
  const { toasts, removeToast } = useToast()

  return (
    <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 space-y-2">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3 }}
            className={`
              px-4 py-3 rounded-md shadow-lg border max-w-md w-full flex items-center justify-between
              ${toastStyles[toast.type]} border-opacity-40
            `}
          >
            <span className="text-sm font-medium">{toast.message}</span>
            <button onClick={() => removeToast(toast.id)}>
              <X className="w-4 h-4 ml-2" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
