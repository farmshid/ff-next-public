// app/[lang]/admin/dashboard/page.tsx

import AdminLayout from "../layout";


export default function AdminDashboardPage() {
  return (
    
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">خوش آمدید مدیر!</h1>
        <p className="text-muted-foreground">از این بخش می‌توانید سیستم را مدیریت کنید.</p>
        {/* بعداً بخش گزارش‌ها، چارت‌ها و اعلان‌ها اضافه می‌شود */}
      </div>
    
  )
}
