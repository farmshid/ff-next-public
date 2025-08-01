//import { toast } from 'react-hot-toast' // یا هر Toast دیگه‌ای که استفاده می‌کنی

import { useToast } from "@/components/toast/ToastContext"

export interface ApiResult<T> {
  data: T
  isSuccess: boolean
  message: string
  statusCode: number
  requestId?: string
}

// Optional: انواع خاص خطاها رو جدا کنی
export class ApiError extends Error {
  constructor(public statusCode: number, public errors: string[], public requestId?: string) {
    super(errors[0] || 'خطایی رخ داده است.')
  }
}

export async function fetchApi<T>(
  url: string,
  options?: RequestInit & { showErrorToast?: boolean }
): Promise<T> {
  const { showErrorToast = true, ...fetchOptions } = options || {}
const toast=useToast();

  const res = await fetch(url, {
    headers: {
      'Content-Type': 'application/json',
      ...fetchOptions.headers,
    },
    ...fetchOptions,
  })

  const json = (await res.json()) as ApiResult<T>

  if (!json.isSuccess) {
    const errors = extractErrors(json)
    if (showErrorToast) toast.showToast(errors[0] || 'خطایی رخ داده است','error')
    throw new ApiError(json.statusCode, errors, json.requestId)
  }

  return json.data
}

function extractErrors(result: any): string[] {
  const errs = result?.data?.errors ?? result?.data

  if (Array.isArray(errs)) return errs
  if (typeof errs === 'object')
    return Object.values(errs)
      .flat()
      .filter((x) => typeof x === 'string')
  return [result?.message || 'خطایی رخ داده است.']
}
