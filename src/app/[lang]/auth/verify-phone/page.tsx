'use client'

import { useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Loader2 } from 'lucide-react'

import { ThemedButton } from '@/components/ThemedButton'
import { ThemedInput } from '@/components/ThemedInput'
import { useToast } from '@/components/toast/ToastContext'

import { normalizeTheme } from '@/lib/normalizeTheme'
import { Mode, Theme } from '@/types/theme'
import { getClientCookies } from '@/lib/getClientCookies'
import { useLocale } from 'next-intl'
import { useResendTimer } from '@/hooks/useResendTimer'
import { sendResendTokenToBackend } from '@/app/api/auth/sendResendTokenToBackend'

const schema = z.object({
  code: z.string().length(6, 'کد باید ۶ رقمی باشد'),
})

type FormData = z.infer<typeof schema>

export default function VerifyPhonePage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const phone = searchParams.get('phone')
  const toast = useToast()
  const lang=useLocale();
  const [loading, setLoading] = useState(false);
const { cooldown, canResend, locked, trigger, attempts } = useResendTimer()


  const [colors, setColors] = useState(() =>
    normalizeTheme('blue', 'light') // پیش‌فرض موقت
  );

  const handleResend = async () => { 
    if (!phone) {
    toast.showToast('شماره موبایل یافت نشد.', 'error')
    return;
    }
  try {
    await sendResendTokenToBackend(phone);
    toast.showToast('کد تایید مجدداً ارسال شد.', 'success')
    const wait = Math.min((attempts + 1) * 60, 4 * 60 * 60)
  trigger(wait)
  } catch (error: any) {
    toast.showToast(error.message, 'error')
  }
  
}



  // بارگذاری تم از cookie سمت کلاینت
  useEffect(() => {
    const cookies = getClientCookies()
    const theme = (cookies['theme'] || 'blue') as Theme
    const mode = (cookies['mode'] || 'light') as Mode
    const normalized = normalizeTheme(theme, mode)
    setColors(normalized)
  }, [])

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    if (!phone) {
      toast.showToast('شماره موبایل یافت نشد.', 'error')
      return
    }

    setLoading(true)

    const res = await fetch('/api/auth/customer/verify-phone', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        phoneNumber: phone,
        token: data.code,
      }),
    })

    const result = await res.json()
    setLoading(false)
console.log('result',result);
    if (res.ok) {
      toast.showToast('شماره تایید شد. لطفاً رمز عبور تعیین کنید.', 'success')
      router.push(`/${lang}/auth/set-password?phone=${phone}`)
    } else {
      toast.showToast(result?.errors?.[0] || 'کد نادرست است.', 'error')
    }
  }

  return (
    <div
      className="max-w-sm mx-auto mt-2 p-4 shadow rounded transition-all"
      style={{
        backgroundColor: colors.card,
        color: colors.text,
        border: `1px solid ${colors.border}`,
      }}
    >
      <h1 className="text-xl font-bold mb-4 text-center">تایید شماره موبایل</h1>
      <p className="text-sm mb-6 text-center">
        کدی که برای {phone} ارسال شده را وارد کنید
      </p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <ThemedInput
          type="text"
          placeholder="کد ۶ رقمی"
          maxLength={6}
          {...register('code')}
        />
        {errors.code && (
          <p className="text-red-500 text-sm">{errors.code.message}</p>
        )}

        <ThemedButton type="submit" disabled={loading} className="w-full">
          {loading ? <Loader2 className="animate-spin w-4 h-4" /> : 'تایید'}
        </ThemedButton>
      </form>
      <div className='space-y-4 mt-3'>
        <ThemedButton
  disabled={!canResend || loading}
  onClick={handleResend}
  className="w-full"
>
  {cooldown > 0 ? `ارسال مجدد در ${cooldown} ثانیه` : 'ارسال مجدد کد'}
</ThemedButton>
      </div>
    </div>
  )
}
