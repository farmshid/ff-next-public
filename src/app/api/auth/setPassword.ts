'use server'

import { postJson } from "@/lib/api-client"



export async function setCustomerPassword(phoneNumber: string, password: string): Promise<void> {
  await postJson('/account/customer/set-password', {
    phoneNumber,
    password,
  })
}
