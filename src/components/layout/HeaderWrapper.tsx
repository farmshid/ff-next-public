// src/components/HeaderWrapper.tsx
import { cookies } from 'next/headers'
import { Mode, Theme } from '@/types/theme'
import Header from './Header'

export default async function HeaderWrapper() {
  const cookieStore =await cookies()
  const theme = (cookieStore.get('theme')?.value || 'blue') as Theme
  const mode = (cookieStore.get('mode')?.value || 'light') as Mode

  return <Header initialTheme={theme} initialMode={mode} />
}
