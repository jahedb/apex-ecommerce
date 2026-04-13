import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'

import { loginAdminAction } from '@/app/admin/actions'
import { isAdminAuthenticated, isAdminConfigured } from '@/lib/admin-auth'

export const metadata: Metadata = {
  title: 'Admin Login',
  description: 'Secure admin access for managing products and orders.',
}

function getMessage(error?: string) {
  if (error === 'credentials') {
    return 'The email or password did not match.'
  }

  if (error === 'config') {
    return 'Set ADMIN_EMAIL and ADMIN_PASSWORD before using the admin area.'
  }

  return null
}

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  if (await isAdminAuthenticated()) {
    redirect('/admin')
  }

  const params = await searchParams
  const message = getMessage(params.error)
  const configured = isAdminConfigured()

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md items-center px-4 py-10">
      <div className="w-full rounded-[2rem] border border-stone-300 bg-white p-8 shadow-[0_30px_80px_-45px_rgba(41,37,36,0.45)]">
        <Link className="text-sm font-medium text-stone-600 hover:text-stone-950" href="/">
          Back to store
        </Link>
        <h1 className="mt-4 text-3xl font-semibold text-stone-950">Admin login</h1>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Use your admin email and password to manage products, shipping, and orders.
        </p>

        {!configured ? (
          <div className="mt-6 rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
            Set `ADMIN_EMAIL`, `ADMIN_PASSWORD`, and `SUPABASE_SERVICE_ROLE_KEY` in your environment
            before opening the admin dashboard.
          </div>
        ) : null}

        {message ? (
          <div className="mt-6 rounded-2xl bg-rose-50 p-4 text-sm leading-6 text-rose-900">
            {message}
          </div>
        ) : null}

        <form action={loginAdminAction} className="mt-8 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Email</span>
            <input
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
              name="email"
              required
              type="email"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Password</span>
            <input
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
              name="password"
              required
              type="password"
            />
          </label>

          <button
            className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
            type="submit"
          >
            Sign in
          </button>
        </form>
      </div>
    </main>
  )
}
