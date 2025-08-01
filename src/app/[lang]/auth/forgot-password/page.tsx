// app/auth/user/forgot-password/page.tsx
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

// Schemas
const phoneSchema = z.object({
  phone: z
    .string()
    .regex(/^09\d{9}$/, 'شماره موبایل معتبر نیست'),
})

const codeSchema = z.object({
  code: z.string().length(6, 'کد باید ۶ رقمی باشد'),
})

const passwordSchema = z
  .object({
    password: z.string().min(6, 'رمز عبور حداقل باید ۶ کاراکتر باشد'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'رمزها مطابقت ندارند',
    path: ['confirmPassword'],
  })

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<'phone' | 'code' | 'password'>('phone')
  const [phone, setPhone] = useState('')

  // Step 1: phone
  const phoneForm = useForm({
    resolver: zodResolver(phoneSchema),
  })

  const handlePhoneSubmit = (data: any) => {
    setPhone(data.phone)
    // TODO: ارسال درخواست به API برای ارسال کد
    setStep('code')
  }

  // Step 2: code
  const codeForm = useForm({
    resolver: zodResolver(codeSchema),
  })

  const handleCodeSubmit = (data: any) => {
    // TODO: اعتبارسنجی کد
    setStep('password')
  }

  // Step 3: set new password
  const passForm = useForm({
    resolver: zodResolver(passwordSchema),
  })

  const handlePasswordSubmit = (data: any) => {
    // TODO: ارسال رمز جدید به API
    console.log('رمز جدید:', data.password)
  }

  return (
    <div className="max-w-md mx-auto mt-20 p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-bold text-center mb-6">
        بازیابی رمز عبور
      </h2>

      {step === 'phone' && (
        <form
          onSubmit={phoneForm.handleSubmit(handlePhoneSubmit)}
          className="space-y-4"
        >
          <div>
            <Label htmlFor="phone">شماره موبایل</Label>
            <Input id="phone" {...phoneForm.register('phone')} />
            {phoneForm.formState.errors.phone && (
              <p className="text-sm text-red-600 mt-1">
                {phoneForm.formState.errors.phone.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full">
            ارسال کد تأیید
          </Button>
        </form>
      )}

      {step === 'code' && (
        <form
          onSubmit={codeForm.handleSubmit(handleCodeSubmit)}
          className="space-y-4"
        >
          <div>
            <Label htmlFor="code">کد تأیید ارسال شده</Label>
            <Input id="code" {...codeForm.register('code')} />
            {codeForm.formState.errors.code && (
              <p className="text-sm text-red-600 mt-1">
                {codeForm.formState.errors.code.message}
              </p>
            )}
          </div>
          <Button type="submit" className="w-full">
            تأیید کد
          </Button>
        </form>
      )}

      {step === 'password' && (
        <form
          onSubmit={passForm.handleSubmit(handlePasswordSubmit)}
          className="space-y-4"
        >
          <div>
            <Label htmlFor="password">رمز جدید</Label>
            <Input
              id="password"
              type="password"
              {...passForm.register('password')}
            />
            {passForm.formState.errors.password && (
              <p className="text-sm text-red-600 mt-1">
                {passForm.formState.errors.password.message}
              </p>
            )}
          </div>

          <div>
            <Label htmlFor="confirmPassword">تکرار رمز جدید</Label>
            <Input
              id="confirmPassword"
              type="password"
              {...passForm.register('confirmPassword')}
            />
            {passForm.formState.errors.confirmPassword && (
              <p className="text-sm text-red-600 mt-1">
                {passForm.formState.errors.confirmPassword.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full">
            ذخیره رمز عبور
          </Button>
        </form>
      )}
    </div>
  )
}
