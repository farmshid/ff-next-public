// types/app-settings.ts

import { z } from "zod";

export const ThemeValues = ["light", "dark"] as const;
export const ThemeEnum = z.enum(ThemeValues);

export const AppSettingsSchema = z.object({
  darkLogoFileId: z.string().min(1, "شناسه لوگوی دارک الزامی است"),
  lightLogoFileId: z.string().min(1, "شناسه لوگوی لایت الزامی است"),
  defaultTheme: ThemeEnum,
});

export type AppSettingsFormValues = z.infer<typeof AppSettingsSchema>;