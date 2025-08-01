// مسیر: src/lib/constants.ts


  // نام کوکی‌ها که می‌خواهید توکن‌ها در آن‌ها ذخیره شوند.
export const ACCESS_TOKEN_COOKIE_NAME = "ff_access_token";
export const REFRESH_TOKEN_COOKIE_NAME = "ff_refresh_token";


const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!BASE_URL) {
  throw new Error("❌ NEXT_PUBLIC_API_BASE_URL is not defined in your environment variables.");
}

export const BACKEND_BASE_URL=BASE_URL;