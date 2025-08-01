
"use client"

import { ReactNode, useEffect, useState } from "react";
import {  useTheme } from "@/context/ThemeContext";
import { ThemeSwitcher } from "@/components/theme/ThemeSwitcher";
import Link from "next/link";
import DotnetImage from "@/components/DotnetImage";

interface AuthLayoutProps {
  children: ReactNode;
}

interface SiteInfo {
  logoFileId: string
  supportPhone: string
  copyright: string
}

function AuthLayoutContent({ children }: AuthLayoutProps) {
  const { colors } = useTheme();
    const [siteInfo, setSiteInfo] = useState<SiteInfo | null>(null);

     useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/appsettings/public`)
      .then((res) => res.json())
      .then(setSiteInfo)
      .catch((err) => console.error('خطا در دریافت اطلاعات سایت:', err))
  }, []);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center px-4 py-6"
      style={{ backgroundColor: colors.background }}
    >
      <header className="w-full max-w-md mb-8 flex justify-between items-center">
         <div className="flex items-center gap-2">
          {siteInfo?.logoFileId && (
            <Link href="/">
              <DotnetImage
      fileId={siteInfo.logoFileId}
      alt="لوگو"
      width={40}
      height={40}
      className="object-contain rounded"
      priority
    />
            </Link>
          )}
        </div>
        <div className="text-sm text-muted" style={{ color: colors.text }}>
          {siteInfo?.supportPhone}
        </div>
        <h1 className="text-2xl font-bold" style={{ color: colors.text }}>
          ورود / ثبت‌ نام
        </h1>
        <ThemeSwitcher />
      </header>

      <main
        className="w-full max-w-md p-6 rounded-xl shadow-md"
        style={{
          backgroundColor: colors.primary,
          color: colors.text,
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default function AuthLayout({ children }: AuthLayoutProps) {
  return (
    
      <AuthLayoutContent>{children}</AuthLayoutContent>
    
  );
}
