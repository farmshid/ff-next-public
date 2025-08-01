'use client'

import { useEffect } from 'react'

export function ScrollClassHandler() {
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > 20) {
        document.documentElement.classList.add('scrolled')
      } else {
        document.documentElement.classList.remove('scrolled')
      }
    }

    window.addEventListener('scroll', onScroll)
    onScroll() // init

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return null
}
