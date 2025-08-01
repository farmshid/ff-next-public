'use server'

import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';


import type { BackendAuthResponse } from '@/types/auth';
import { ACCESS_TOKEN_COOKIE_NAME, BACKEND_BASE_URL, REFRESH_TOKEN_COOKIE_NAME } from './constants';
import { setAuthCookies } from './auth-cookies';
import { ApiException } from '@/types/api';



// ----------------------------------------------
// تابع اصلی unified fetch با پشتیبانی از توکن و refresh
// ----------------------------------------------
export async function authenticatedFetchUnified(
  urlOrPath: string | URL,
  locale?: string | null,
  options?: RequestInit
): Promise<Response> {
  const headersList = await headers();
  const finalLocale = locale ?? headersList.get("x-next-intl-locale") ?? "fa";

  const cookieStore = await cookies();
  const accessToken = cookieStore.get(ACCESS_TOKEN_COOKIE_NAME)?.value;
  const refreshToken = cookieStore.get(REFRESH_TOKEN_COOKIE_NAME)?.value;

  const requestHeaders: HeadersInit = {
    ...options?.headers,
  };

  if (
    !(requestHeaders as Record<string, string>)["Content-Type"] &&
    !(options?.body instanceof FormData)
  ) {
    (requestHeaders as Record<string, string>)["Content-Type"] = "application/json";
  }

  const requestOptions: RequestInit = {
    ...options,
    headers: requestHeaders,
  };

  const url = typeof urlOrPath === 'string'
    ? new URL(`${BACKEND_BASE_URL}${urlOrPath}`)
    : urlOrPath;

  url.searchParams.set("lang", finalLocale);

  if (accessToken) {
    requestOptions.headers = {
      ...requestOptions.headers,
      Authorization: `Bearer ${accessToken}`,
    };

    const response = await fetch(url.toString(), requestOptions);
    if (response.ok) return response;
    if (response.status !== 401) return response;

    console.warn("Access Token expired or invalid. Attempting to refresh...");
  }

  if (refreshToken) {
    try {
      const refreshResponse = await fetch(`${BACKEND_BASE_URL}/account/refresh-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshResponse.ok) {
        const data: BackendAuthResponse = await refreshResponse.json();
        await setAuthCookies(data.accessToken!, data.refreshToken!, data.refreshTokenExpirySeconds!);

        requestOptions.headers = {
          ...requestOptions.headers,
          Authorization: `Bearer ${data.accessToken}`,
        };

        return await fetch(url.toString(), requestOptions);
      }
    } catch (err) {
      console.error("Refresh Token failed:", err);
    }
  }

  redirect(`/${finalLocale}/login`);
}

// ----------------------------------------------
// Helpers برای خواندن JSON با خطای واضح
// ----------------------------------------------
export async function fetchJson<T>(
  urlOrPath: string | URL,
  locale?: string | null,
  options?: RequestInit
): Promise<T> {
  const response = await authenticatedFetchUnified(urlOrPath, locale, options);

  const text = await response.text();
  let json: any = {};

  try {
    json = text ? JSON.parse(text) : {};
  } catch (_) {
    json = {};
  }

  if (!response.ok) {
// استخراج خطاها از data.errors (برای ModelState یا ApiResult)
    const errorsObject = json?.data;
    if (errorsObject && typeof errorsObject === 'object') {
      const allMessages: string[] = [];

      for (const value of Object.values(errorsObject)) {
        if (Array.isArray(value)) {
          allMessages.push(...value);
        }
      }

      if (allMessages.length > 0) {
        throw new ApiException(allMessages.join(' / '), response.status, json);
      }
    }

    // استخراج پیام خطا از قالب‌های مختلف
    const message =
      json?.data?.errors?.[0] ||
      json?.data?.message ||
      json?.message ||
      `خطای API با وضعیت ${response.status}`;

    throw new ApiException(message, response.status, json);
  }

  return json as T;
}


// ----------------------------------------------
// متدهای ساده شده برای POST/PUT/DELETE
// ----------------------------------------------
export async function postJson<T>(
  path: string,
  data: object,
  locale?: string
): Promise<T> {
  return await fetchJson<T>(path, locale, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function putJson<T>(
  path: string,
  data: object,
  locale?: string
): Promise<T> {
  return await fetchJson<T>(path, locale, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteJson<T>(
  path: string,
  locale?: string
): Promise<T> {
  return await fetchJson<T>(path, locale, {
    method: 'DELETE',
  });
}


export async function refreshAccessToken(): Promise<boolean> {
  try {
   
 const refreshToken =(await cookies()).get(REFRESH_TOKEN_COOKIE_NAME)?.value
    if (!refreshToken) return false;

      const refreshResponse = await fetch(`${BACKEND_BASE_URL}/account/refresh-token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      });

      if (refreshResponse.ok) {
        const data: BackendAuthResponse = await refreshResponse.json();
        await setAuthCookies(data.accessToken!, data.refreshToken!, data.refreshTokenExpirySeconds!);

     
         return true;
      }
      return false;

  } catch (err) {
    console.error('خطا در refreshAccessToken:', err)
    return false
  }
}