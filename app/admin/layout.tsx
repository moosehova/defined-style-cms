import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AdminNav from './components/AdminNav'
import AdminHeader from './components/AdminHeader'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login')
  return (
    <div className="min-h-screen bg-surface">
      <AdminNav />
      <div className="pl-72">
        <AdminHeader />
        <main className="relative pt-16 bg-surface min-h-screen w-full px-margin-lg py-space-lg">
          {children}
        </main>
      </div>
    </div>
  )
}
