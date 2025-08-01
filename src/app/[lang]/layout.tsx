// app/[lang]/layout.tsx
import { ReactNode } from "react";
// import { getDictionary } from "@/lib/getDictionary";
import { Lang } from "@/types/language";
// import { DictionaryProvider } from "@/context/DictionaryContext";
import { ThemeProvider } from "@/context/ThemeContext";
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from "next-intl/server";
import { Mode, Theme } from "@/types/theme";
import { cookies } from "next/headers";

interface LangLayoutProps {
  children: ReactNode;
  params: { lang: Lang };
}

export default async function LangLayout({ children, params }: LangLayoutProps) {
  const { lang } =await params;
  const dir = lang === "fa" ? "rtl" : "ltr";
  // const dict = await getDictionary(lang);
     const messages = await getMessages({ locale: lang });

     const cookieStore =await  cookies();
       const theme = (cookieStore.get('theme')?.value || 'blue') as Theme
       const mode = (cookieStore.get('mode')?.value || 'light') as Mode


  return (
    <div className={lang === "fa" ? "font-vazir" : "font-inter"} dir={dir} lang={lang}>
       <NextIntlClientProvider locale={lang} messages={messages}>
             <ThemeProvider initialMode={mode} initialTheme={theme}>
            {children}
          </ThemeProvider>
        </NextIntlClientProvider>
       
    </div>
  );
}

// import { ReactNode } from "react";
// import { getDictionary } from "@/lib/getDictionary";


// interface LangLayoutProps {
//   children: ReactNode;
//   params: { lang: "fa" | "en" };
// }

// export default async function LangLayout({ children, params }: LangLayoutProps) {
//   const { lang } = params;
//   const dict = await getDictionary(lang);
//   const dir = lang === "fa" ? "rtl" : "ltr";

//   return (
//     <html lang={lang} dir={dir}>
//       <body>
//         {/* می‌تونی context یا provider بزنی اینجا برای دادن ترجمه */}
//         {children}
//       </body>
//     </html>
//   );
// }

