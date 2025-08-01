import { postJson } from '@/lib/api-client'
import { NextResponse } from 'next/server'
import { z } from 'zod'

// شِما برای ورودی
const schema = z.object({
  phoneNumber: z.string().regex(/^09\d{9}$/, 'شماره موبایل نامعتبر است'),
  token: z.string().length(6, 'کد باید ۶ رقمی باشد'),
})



export async function POST(req: Request) {
  const body = await req.json()

  const parse = schema.safeParse(body)
  if (!parse.success) {
    const error =  'اطلاعات نامعتبر'
    return NextResponse.json({ errors: [error] }, { status: 400 })
  }

  const { phoneNumber, token } = parse.data

  try {
    const result = await postJson('/account/customer/verify-phone', { phoneNumber, token });
  //  console.log('result',result);
    return NextResponse.json(result)
  } catch (err: any) {
     console.log('err',err);
    const errorList = err?.response?.errors ?? [err.message ?? 'خطای ناشناخته']
    return NextResponse.json({ errors: errorList }, { status: err.statusCode ?? 500 })
  }
}
