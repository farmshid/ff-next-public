"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

import { useToast } from "@/components/toast/ToastContext";
import { AppSettingsFormValues, AppSettingsSchema } from "@/types/app-settings";
import { ThemedInput } from "@/components/ThemedInput";
import { ThemedSelect } from "@/components/ThemedSelect";
import { ThemedButton } from "@/components/ThemedButton";
import { getAppSettings, updateAppSettings } from "@/lib/app-settings";




export default function AppSettingsForm({ initialValues }: { initialValues: AppSettingsFormValues }) {
  const toast = useToast();
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<AppSettingsFormValues>({
    resolver: zodResolver(AppSettingsSchema),
    defaultValues: initialValues,
  });

 useEffect(() => {
    reset(initialValues); // در صورتی که بعداً بیاد
  }, [initialValues, reset]);

  const onSubmit = async (values: AppSettingsFormValues) => {
    try {
      await updateAppSettings(values);
      toast.showToast("تنظیمات با موفقیت ذخیره شد.", "success");
    } catch {
      toast.showToast("ذخیره تنظیمات با خطا مواجه شد.", "error");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl">
      <ThemedInput
        label="شناسه لوگوی دارک"
        {...register("darkLogoFileId")}
        error={errors.darkLogoFileId?.message}
      />

      <ThemedInput
        label="شناسه لوگوی لایت"
        {...register("lightLogoFileId")}
        error={errors.lightLogoFileId?.message}
      />

      <Controller
        control={control}
        name="defaultTheme"
        render={({ field }) => (
          <ThemedSelect
            label="تم پیش‌فرض"
            value={field.value}
            onChange={field.onChange}
            options={[
              { value: "light", label: "روشن" },
              { value: "dark", label: "تاریک" },
            ]}
            error={errors.defaultTheme?.message}
          />
        )}
      />

      <div className="pt-4">
        <ThemedButton type="submit" loading={isSubmitting}>
          ذخیره تنظیمات
        </ThemedButton>
      </div>
    </form>
  );
}
