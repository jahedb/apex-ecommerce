import Link from 'next/link'

import { logoutAdminAction } from '@/app/admin/actions'
import { requireAdminAuth } from '@/lib/admin-auth'

export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  await requireAdminAuth()

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <header className="border-b border-stone-300 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
              Apex Admin
            </p>
            <h1 className="text-lg font-semibold text-stone-950">Operations dashboard</h1>
          </div>

          <nav className="flex items-center gap-3 text-sm font-medium text-stone-700">
            <Link className="hover:text-stone-950" href="/admin">
              Overview
            </Link>
            <Link className="hover:text-stone-950" href="/admin/products">
              Products
            </Link>
            <Link className="hover:text-stone-950" href="/admin/stock">
              Stock
            </Link>
            <Link className="hover:text-stone-950" href="/admin/quotes">
              Quotes
            </Link>
            <Link className="hover:text-stone-950" href="/admin/orders">
              Orders
            </Link>
            <form action={logoutAdminAction}>
              <button className="rounded-full border border-stone-300 px-4 py-2 hover:border-stone-500" type="submit">
                Log out
              </button>
            </form>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</main>
    </div>
  )
}
