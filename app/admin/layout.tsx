import { getSession } from '@/lib/auth'
import { redirect } from 'next/navigation'
import AdminShell from './components/AdminShell'

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession()
  if (!session) redirect('/login')
  return <AdminShell>{children}</AdminShell>
}
