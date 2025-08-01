// app/[lang]/publicanduser/layout.tsx


// import AuthHydrator from '@/components/AuthHydrator'
import { Footer } from '@/components/layout/Footer'
import HeaderWrapper from '@/components/layout/HeaderWrapper'
// import Header from '@/components/layout/Header'

export default function PublicAndUserLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
     {/* <AuthHydrator /> */}
      {/* <Header /> */}
      <HeaderWrapper />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </>
  )
}
