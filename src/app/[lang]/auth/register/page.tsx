// app/auth/user/register/page.tsx
"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

const schema = z.object({
  firstName: z.string().min(2, "نام الزامی است"),
  lastName: z.string().min(2, "نام خانوادگی الزامی است"),
});

type FormData = z.infer<typeof schema>;

export default function RegisterUserPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = (data: FormData) => {
    // TODO: ارسال اطلاعات به API برای ثبت‌نام نهایی کاربر
    console.log("ثبت نام کاربر:", data);
  };

  return (
    <div className="max-w-md mx-auto mt-20 p-6 rounded-lg shadow-md bg-white dark:bg-gray-900">
      <h2 className="text-2xl font-semibold text-center mb-4">تکمیل ثبت‌نام</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <Label htmlFor="firstName">نام</Label>
          <Input id="firstName" {...register("firstName")} />
          {errors.firstName && (
            <p className="text-red-600 text-sm">{errors.firstName.message}</p>
          )}
        </div>

        <div>
          <Label htmlFor="lastName">نام خانوادگی</Label>
          <Input id="lastName" {...register("lastName")} />
          {errors.lastName && (
            <p className="text-red-600 text-sm">{errors.lastName.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full">
          ثبت‌نام
        </Button>
      </form>
    </div>
  );
}
