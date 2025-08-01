"use client"
import { useCallback, useEffect, useState } from 'react'

const ATTEMPTS_KEY = 'ff_vmt_resend_attempts'
const TIMER_KEY = 'ff_vmt_resend_timer_until'

export function useResendTimer() {
  const [cooldown, setCooldown] = useState(0)
  const [attempts, setAttempts] = useState<number>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem(ATTEMPTS_KEY)
      return saved ? parseInt(saved, 10) : 0
    }
    return 0
  })

  const [locked, setLocked] = useState(false)

  // بررسی زمان پایان انتظار از localStorage
  useEffect(() => {
    if (typeof window === 'undefined') return

    const until = localStorage.getItem(TIMER_KEY)
    if (until) {
      const remaining = Math.floor((parseInt(until, 10) - Date.now()) / 1000)
      if (remaining > 0) {
        setCooldown(remaining)
      }
    }
  }, [])

  // شمارش معکوس
  useEffect(() => {
    if (cooldown <= 0) return

    const interval = setInterval(() => {
      setCooldown(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [cooldown])

  // قفل شدن بعد از 3 تلاش
  useEffect(() => {
    if (attempts >= 3) {
      setLocked(true)
    }
  }, [attempts])

  const trigger = useCallback((seconds: number) => {
    const now = Date.now()
    const next = now + seconds * 1000
    localStorage.setItem(TIMER_KEY, next.toString())

    const newAttempts = attempts + 1
    localStorage.setItem(ATTEMPTS_KEY, newAttempts.toString())

    setAttempts(newAttempts)
    setCooldown(seconds)
  }, [attempts])

  return {
    cooldown,
    canResend: cooldown === 0 && !locked,
    trigger,
    attempts,
    locked,
  }
}
