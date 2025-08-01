'use client'

import { ReactNode } from 'react'

import { useTheme } from '@/context/ThemeContext'
import { motion } from 'framer-motion'
import AdminFooter from './_components/AdminFooter'
import AdminHeader from './_components/AdminHeader'
import AdminSidebar from './_components/AdminSidebar'
// import HeaderWrapper from '@/components/layout/HeaderWrapper'
// import AuthHydrator from '@/components/AuthHydrator'


export default function AdminLayout({ children }: { children: ReactNode }) {
  const { colors } = useTheme()

  return (
    <div className="flex h-screen" style={{ backgroundColor: colors.background, color: colors.text }}>
       {/* <AuthHydrator /> */}
       {/* <HeaderWrapper /> */}
      <AdminSidebar />
      <div className="flex flex-col flex-1">
        <AdminHeader />
        <motion.main
          className="flex-1 p-6 overflow-auto"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.main>
        <AdminFooter />
      </div>
    </div>
  )
}
