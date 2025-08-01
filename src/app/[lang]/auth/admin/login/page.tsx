'use client'

import { useState } from 'react'
import { loginAdmin } from '@/actions/auth/login-admin'

import { useRouter } from 'next/navigation'
import { verify2faAdmin } from '@/actions/auth/verify-admin-2fa'
import { ThemedInput } from '@/components/ThemedInput'
import { ThemedButton } from '@/components/ThemedButton'
import { ErrorModal } from '@/components/ErrorModal'
import { Toast } from '@/components/Toast'
import { useToast } from '@/components/toast/ToastContext'
import { FormAlert } from '@/components/FormAlert'
import { useLocale } from 'next-intl'


export default function AdminLoginForm() {
  const [step, setStep] = useState<'login' | '2fa'>('login')
  const [tempToken, setTempToken] = useState('')
  const [usernameOrEmail, setUsernameOrEmail] = useState('')
  const [password, setPassword] = useState('')
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const router = useRouter();
  const toast = useToast();
  const locale=useLocale();

  async function handleLogin() {
    try {
      const res = await loginAdmin({ usernameOrEmail, password })
    if(res.success===false){
        setError(res.message!);
        toast.showToast(res.message!, 'error');
    }else{
      if (res.step! === '2fa') {
        setTempToken(res.tempToken!)
        setStep('2fa')
      } else {
        router.push(`/${locale}/admin/dashboard`);
      }
    }
    } catch (err: any) {
      setError(err.message);
      toast.showToast(err.message, 'error');
    }
  }

  async function handleVerify2FA() {
    try {
      await verify2faAdmin({ code, tempToken })
      router.push(`/${locale}/admin/dashboard`)
    } catch (err: any) {
      setError(err.message);
      toast.showToast(err.message, 'error');
    }
  }

  return (
    <div className="space-y-4">
       
      {error && <FormAlert message={error} variant="error" closable />}
      {/* <FormAlert message="رمز عبور اشتباه است." variant="error" closable />
<FormAlert message="ورود با موفقیت انجام شد." variant="success" />
<FormAlert
  message={['فرم ناقص است.', 'نام کاربری الزامی است.']}
  variant="warning"
  closable
/> */}

      {step === 'login' ? (
        <>
          <ThemedInput
            value={usernameOrEmail}
            onChange={(e) => setUsernameOrEmail(e.target.value)}
            placeholder="ایمیل یا نام کاربری"
            label="نام کاربری یا ایمیل"
            autoComplete="username"
          />
          <ThemedInput
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور"
            label="رمز عبور"
            autoComplete="current-password"
          />
          <ThemedButton onClick={handleLogin}>ورود</ThemedButton>
        </>
      ) : (
        <>
          <ThemedInput
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="کد تایید ۲ مرحله‌ای"
            label="کد ۲FA"
          />
          <ThemedButton onClick={handleVerify2FA}>تایید</ThemedButton>
        </>
      )}
    </div>
  )
}
