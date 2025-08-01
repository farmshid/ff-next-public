// /[lang]/admin/app-settings/page.tsx
import { fetchJson } from "@/lib/api-client";
import { getCurrentLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import AppSettingsForm from "./_components/app-settings-form";
import { AppSettingsFormValues } from "@/types/app-settings";
import ErrorMessage from "@/components/ErrorMessage";


export default async function AdminAppSettingsPage() {
  const locale = await getCurrentLocale();


  let data: AppSettingsFormValues| null = null;
   let error = false;

  try {
    data = await fetchJson<AppSettingsFormValues>("/admin/appsettings", locale);
  } catch (e) {
    console.log(e);
    error = true;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">تنظیمات اپلیکیشن</h1>
       {error ? (
        <ErrorMessage />
      ) : (
      <AppSettingsForm initialValues={data!} />
        )}
    </div>
  );
}
