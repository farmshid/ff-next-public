// lib/api/app-settings.ts
'use server';


import type { AppSettingsFormValues } from '@/types/app-settings';
import { fetchJson, putJson } from './api-client';

// گرفتن تنظیمات فعلی برنامه
export async function getAppSettings(): Promise<AppSettingsFormValues> {
  return await fetchJson<AppSettingsFormValues>('/admin/app-settings');
}

// به‌روزرسانی تنظیمات برنامه
export async function updateAppSettings(data: AppSettingsFormValues): Promise<void> {
  await putJson<void>('/admin/app-settings', data);
}
