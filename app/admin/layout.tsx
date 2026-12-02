import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AdminNav from './components/AdminNav'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/admin/login')
  return (
    <div className="min-h-screen flex">
      <AdminNav />
      <main className="flex-1 p-6 overflow-auto">{children}</main>
    </div>
  )
}
