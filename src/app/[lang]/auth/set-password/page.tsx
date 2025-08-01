"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/toast/ToastContext";
import { useSearchParams, useRouter } from "next/navigation";
import { useLocale } from "next-intl";

import { useState } from "react";
import { ThemedInput } from "@/components/ThemedInput";
import { ThemedButton } from "@/components/ThemedButton";
import { setCustomerPassword } from "@/app/api/auth/setPassword";

const passwordSchema = z
  .object({
    password: z.string().min(6, "رمز باید حداقل ۶ کاراکتر باشد"),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "رمزها یکسان نیستند",
    path: ["confirmPassword"],
  });

type PasswordData = z.infer<typeof passwordSchema>;

export default function SetPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PasswordData>({
    resolver: zodResolver(passwordSchema),
  });

  const toast = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const lang = useLocale();
  const phone = searchParams.get("phone");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: PasswordData) => {
    if (!phone) {
      toast.showToast("شماره موبایل یافت نشد.", "error");
      return;
    }

    setLoading(true);
    try {
      await setCustomerPassword(phone, data.password);
      toast.showToast("رمز با موفقیت ثبت شد. اکنون وارد شوید.", "success");
      router.push(`/${lang}/auth/login?phone=${phone}`);
    } catch (err: any) {
      toast.showToast(err?.message || "خطا در ثبت رمز عبور", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-2 p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-semibold text-center mb-4">تعیین رمز عبور</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="password">رمز عبور</Label>
          <ThemedInput type="password" id="password" {...register("password")} />
          {errors.password && (
            <p className="text-red-600 text-sm">{errors.password.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="confirmPassword">تکرار رمز عبور</Label>
          <ThemedInput
            type="password"
            id="confirmPassword"
            {...register("confirmPassword")}
          />
          {errors.confirmPassword && (
            <p className="text-red-600 text-sm">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        <ThemedButton type="submit" className="w-full" disabled={loading}>
          {loading ? "در حال ذخیره..." : "ذخیره رمز و ورود"}
        </ThemedButton>
      </form>
    </div>
  );
}
