import type { Metadata } from 'next'
import Link from 'next/link'

const pages = [
  {
    href: '/terms',
    title: 'Terms and Conditions',
    description: 'Website and sale terms, payment method summary, and key transaction rules.',
  },
  {
    href: '/privacy',
    title: 'Privacy Notice',
    description: 'POPIA-focused notice for customer and website personal information.',
  },
  {
    href: '/returns',
    title: 'Returns and Refunds',
    description: 'Damage, defect, exchange, refund, and custom-product handling.',
  },
  {
    href: '/delivery',
    title: 'Delivery and Collection',
    description: 'Courier, collection, and lead-time guidance.',
  },
  {
    href: '/paia',
    title: 'PAIA Manual',
    description: 'Access-to-information contact and placeholder manual page.',
  },
  {
    href: '/contact',
    title: 'Contact Us',
    description: 'Required supplier identity and contact details.',
  },
]

export const metadata: Metadata = {
  title: 'Legal',
  description: 'Legal and disclosure pages for Apex Steel Works.',
}

export default function LegalHubPage() {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="space-y-6">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight text-stone-950">Legal</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">
            Core disclosure, privacy, returns, delivery, and access-to-information pages for the
            store.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {pages.map((page) => (
            <Link
              key={page.href}
              className="rounded-[2rem] border border-stone-300 bg-white p-6 transition hover:border-stone-500"
              href={page.href}
            >
              <h2 className="text-xl font-semibold text-stone-950">{page.title}</h2>
              <p className="mt-2 text-sm leading-6 text-stone-600">{page.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
