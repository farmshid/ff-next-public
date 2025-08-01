'use server'

import { postJson } from "@/lib/api-client"



export async function sendResendTokenToBackend(phoneNumber: string): Promise<void> {
  try {
    await postJson('/account/customer/resend-verification-code', { phoneNumber })
  } catch (err: any) {
    const message = err?.message || 'ارسال مجدد کد با خطا مواجه شد.'
    throw new Error(message)
  }
}
