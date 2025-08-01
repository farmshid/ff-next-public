import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'

export async function POST() {
  const cookieStore =await cookies()

  // حذف کوکی توکن
  cookieStore.set('token', '', {
    httpOnly: true,
    path: '/',
    expires: new Date(0),
  })

  return NextResponse.json({ success: true })
}
