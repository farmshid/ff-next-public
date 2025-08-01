'use client'

import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter, useSearchParams } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { useToast } from '@/components/toast/ToastContext'
import { postJson } from '@/lib/api-client'
import { ACCESS_TOKEN_COOKIE_NAME, REFRESH_TOKEN_COOKIE_NAME } from '@/lib/constants'
import { useLocale } from 'next-intl'


const schema = z.object({
  password: z.string().min(6, 'رمز عبور حداقل باید ۶ کاراکتر باشد'),
})

type FormData = z.infer<typeof schema>

export default function PasswordLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const phone = searchParams.get('phone')
  const toast = useToast()
const lang=useLocale();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const onSubmit = async (data: FormData) => {
    if (!phone) {
      toast.showToast('شماره موبایل یافت نشد.', 'error')
      return
    }

    try {
      const result = await postJson<{
        accessToken: string
        refreshToken: string
      }>('/account/customer/password-login', {
        phoneNumber: phone,
        password: data.password,
      })

      // ذخیره توکن‌ها یا ریدایرکت
      document.cookie = `${ACCESS_TOKEN_COOKIE_NAME}=${result.accessToken}; path=/`
      document.cookie = `${REFRESH_TOKEN_COOKIE_NAME}=${result.refreshToken}; path=/`

      toast.showToast('ورود با موفقیت انجام شد', 'success')
      router.push(`/${lang}/user/dashboard`) // تغییر بده به صفحه‌ی مناسب
    } catch (error: any) {
      toast.showToast(error.message || 'خطا در ورود با رمز', 'error')
    }
  }

  return (
    <div className="max-w-md mx-auto mt-4 p-6 bg-white dark:bg-gray-900 shadow rounded">
      <h1 className="text-2xl font-bold text-center mb-4">ورود با رمز عبور</h1>
      <p className="text-sm text-center mb-6">برای شماره: {phone}</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="password">رمز عبور</Label>
          <Input id="password" type="password" {...register('password')} />
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password.message}</p>
          )}
        </div>

        <Button type="submit" disabled={isSubmitting} className="w-full">
          ورود
        </Button>
      </form>
    </div>
  )
}
