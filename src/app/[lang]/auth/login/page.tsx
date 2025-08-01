'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { ACCESS_TOKEN_COOKIE_NAME, REFRESH_TOKEN_COOKIE_NAME } from '@/lib/constants'
import { ThemedInput } from '@/components/ThemedInput'
import { ThemedButton } from '@/components/ThemedButton'
import { ApiResult } from '@/types/api'
import { CustomerLoginResponse, LoginStep } from '@/types/auth'
import { useLocale } from 'next-intl'

const schema = z.object({
  phone: z.string().regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
})

export default function EnterPhonePage() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema)
  })
  const [loading, setLoading] = useState(false)
  const router = useRouter();
  const lang=useLocale();

  const onSubmit = async (data: { phone: string }) => {
    setLoading(true)

    try {
      const loginRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/account/customer/login-phone`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phoneNumber: data.phone })
      })

      const loginDataJson:ApiResult<CustomerLoginResponse> = await loginRes.json();
      const loginData=loginDataJson.data!;
//console.log('loginData',loginData);
      if (!loginData.succeeded && loginData.nextStep === LoginStep.Register) {
        // ثبت‌نام موقت
        const registerRes = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/account/customer/register`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ phoneNumber: data.phone, firstName: '', lastName: '' })
        })

        if (!registerRes.ok) {
          alert('ثبت‌نام انجام نشد')
          setLoading(false)
          return;
        }

        router.push(`/${lang}/auth/verify-phone?phone=${data.phone}`)
        return;
      }

      switch (loginData.nextStep) {
        case LoginStep.VerifyMobile:
          router.push(`/${lang}/auth/verify-phone?phone=${data.phone}`)
          break
        case LoginStep.EnterPassword:
          router.push(`/${lang}/auth/password-login?phone=${data.phone}`)
          break
        case LoginStep.SetPassword:
          router.push(`/${lang}/auth/set-password?phone=${data.phone}`)
          break
        case LoginStep.SuccessLogin:
          localStorage.setItem(ACCESS_TOKEN_COOKIE_NAME, loginData.accessToken!)
          localStorage.setItem(REFRESH_TOKEN_COOKIE_NAME, loginData.refreshToken!)
          router.push(`/${lang}/user/dashboard`)
          break
        default:
          alert('خطا در مرحله ورود')
      }
    } catch (err) {
      alert('خطا در ارتباط با سرور')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 max-w-md mx-auto bg-primary">
      <h2 className="text-xl font-bold mb-2">ورود با شماره موبایل</h2>
      <ThemedInput {...register('phone')} placeholder="شماره موبایل" className="input input-bordered w-full" />
      {errors.phone && <p className="text-color text-sm">{errors.phone.message}</p>}
      <ThemedButton disabled={loading} type="submit" className="btn btn-primary w-full">
        {loading ? 'در حال ارسال...' : 'ادامه'}
      </ThemedButton>
    </form>
  )
}
