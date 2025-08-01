'use client'

import { useTheme } from '@/context/ThemeContext'

import { ThemedSelect } from '../ThemedSelect';
import { ThemedButton } from '../ThemedButton';
import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation';

export function ThemeSwitcher() {
    const router = useRouter()
  const { theme, setTheme, mode, setMode } = useTheme()

  return (
    <div className="p-4 flex items-center gap-4">
      <ThemedSelect
        value={theme}
        onChange={(val) => {
            setTheme(val as any);
            Cookies.set('theme', val);
            router.refresh()

        }}
        options={[
          { label: 'آبی', value: 'blue' },
          { label: 'قرمز', value: 'red' },
          { label: 'سبز', value: 'green' },
          { label: 'بنفش', value: 'purple' },
        ]}
      />


      <ThemedButton variant="outline" onClick={() => {
        const newMode = mode === 'light' ? 'dark' : 'light'
setMode(newMode)
Cookies.set('mode', newMode)
 router.refresh()
       
        }} className='flex '>
        {mode === 'light' ? '🌙 دارک' : '☀️ لایت'}
      </ThemedButton>
    </div>
  )
}
