// src/app/[lang]/page.tsx
import { isUserAuthenticated } from '@/lib/auth'


export default async function HomePage() {
  const isAuthenticated =await isUserAuthenticated()

  return (
    <>
     
      <main className="space-y-6">
        <section className="hero">اسلایدر</section>

        {isAuthenticated && (
          <section className="user-section">
            <h2>سلام کاربر عزیز 👋</h2>
            {/* لینک به پنل یا سفارشات */}
          </section>
        )}

        <section className="features">ویژگی‌ها</section>
      </main>

    </>
  )
}
