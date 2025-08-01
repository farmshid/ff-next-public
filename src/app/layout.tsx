// app/layout.tsx
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import localFont from "next/font/local";
import './globals.css';
import { ThemeProvider } from "@/context/ThemeContext";
import { ToastProvider } from "@/components/toast/ToastContext";
import { ToastContainer } from "@/components/toast/ToastContainer";
import { cookies } from "next/headers";
import { Mode, Theme } from "@/types/theme";
import { ScrollClassHandler } from "@/components/layout/ScrollClassHandler";
import BackToTopButton from "@/components/layout/BackToTopButton";



// بارگذاری فونت وزیر از فولدر public/fonts/vazirmatn
const vazir = localFont({
  src: [
      {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Thin.woff2",
      weight: "100",
      style: "normal",
    },
     {
      path: "../../public/fonts/vazirmatn/Vazirmatn-ExtraLight.woff2",
      weight: "200",
      style: "normal",
    },
     {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Medium.woff2",
      weight: "500",
      style: "normal",
    },
     {
      path: "../../public/fonts/vazirmatn/Vazirmatn-SemiBold.woff2",
      weight: "600",
      style: "normal",
    },
     {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Bold.woff2",
      weight: "700",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-ExtraBold.woff2",
      weight: "800",
      style: "normal",
    },
    {
      path: "../../public/fonts/vazirmatn/Vazirmatn-Black.woff2",
      weight: "900",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

interface RootLayoutProps {
  children: ReactNode;
}

export default async function RootLayout({ children }: RootLayoutProps) {

   const cookieStore =await cookies();
  const theme = (cookieStore.get('theme')?.value || 'blue') as Theme
  const mode = (cookieStore.get('mode')?.value || 'light') as Mode
  return (
   <html lang="en">
  <body className={`${vazir.variable} ${inter.variable}`}>
    <ThemeProvider initialMode={mode} initialTheme={theme}>
      <ToastProvider>
         <ScrollClassHandler />
          {children}
          <BackToTopButton />
          <ToastContainer />
        </ToastProvider>
          
        </ThemeProvider>
  </body>
</html>
  );
}
