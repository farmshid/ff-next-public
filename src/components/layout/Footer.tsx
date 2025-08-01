// components/layout/Footer.tsx

import { normalizeTheme } from "@/lib/normalizeTheme";
import { Mode, Theme } from "@/types/theme";
import { cookies } from "next/headers";

export async function Footer() {
     const cookieStore =await cookies();
      const theme = (cookieStore.get('theme')?.value || 'blue') as Theme
      const mode = (cookieStore.get('mode')?.value || 'light') as  Mode
      const colors = normalizeTheme(theme, mode)
  return (
    <footer className="border-t text-sm mt-10" style={{
          backgroundColor: colors.background,
          color: colors.text,
        }}> 
      <div className="container mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© {new Date().getFullYear()} تمام حقوق محفوظ است.</p>
        <div className="flex items-center gap-4">
          <a href="/privacy" className="hover:underline">حریم خصوصی</a>
          <a href="/terms" className="hover:underline">قوانین</a>
          {/* نماد اعتماد و ... */}
        </div>
      </div>
    </footer>
  )
}
