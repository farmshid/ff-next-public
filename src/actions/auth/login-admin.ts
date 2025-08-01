'use server'

import { ACCESS_TOKEN_COOKIE_NAME, REFRESH_TOKEN_COOKIE_NAME } from '@/lib/constants'
import { ApiResult } from '@/types/api'
import { AdminLoginResponseData } from '@/types/auth'
import { cookies } from 'next/headers'

interface LoginAdminInput {
  usernameOrEmail: string
  password: string
}

export async function loginAdmin({ usernameOrEmail, password }: LoginAdminInput)
:Promise<{success:boolean,step?:string,tempToken?:string,message?:string}> {
  const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL
  if (!BASE_URL) return {success:false,message: "API base URL is not defined."}

  try {
    const res = await fetch(`${BASE_URL}/account/admin-login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ usernameOrEmail, password }),
    })

    if (!res.ok) {
      const errorData = await res.json();
      return {success:false,message: errorData.message || "خطا در ورود"}
      
    }

    const data:ApiResult<AdminLoginResponseData> = await res.json();
//console.log(data);
    if (data.isSuccess && data.data){
const resData=data.data!;
if( resData.requiresTwoFactor) {
    return {success:true, step: '2fa', tempToken: resData.refreshToken!}
  }

   // فرض: API یک token برمی‌گردونه
    const accessToken = resData.accessToken;
    if (!accessToken)  return {success:false,message: "توکن دسترسی دریافت نشد."};

     const refreshToken = resData.refreshToken;
    if (!refreshToken) return {success:false,message: "توکن رفرش دریافت نشد."}; 

   // اگر ۲FA نبود
  (await cookies()).set(ACCESS_TOKEN_COOKIE_NAME, accessToken!, { httpOnly: true });
  (await cookies()).set(REFRESH_TOKEN_COOKIE_NAME, refreshToken!, { httpOnly: true });

  return {success:true, step: 'done' }

}

 return {success:false,message:  "مشخصات ورود صحیح نیست"}
      

   
  } catch (err: any) {
    return {
      success: false,
      message: err.message || "خطای ناشناخته"
    }
  }
}
