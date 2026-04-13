import Link from 'next/link'

import { company, stripProtocol } from '@/lib/company'

const footerLinks = [
  { href: '/contact', label: 'Contact' },
  { href: '/terms', label: 'Terms' },
  { href: '/privacy', label: 'Privacy' },
  { href: '/returns', label: 'Returns' },
  { href: '/delivery', label: 'Delivery' },
  { href: '/paia', label: 'PAIA' },
]

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-stone-300 bg-white/80">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
            {company.tradingName}
          </p>
          <p className="mt-3 max-w-md text-sm leading-6 text-stone-600">
            Steel channels, brackets, shelving, and accessories with simple guest checkout for South
            African builders, carpenters, and fabricators.
          </p>
          <dl className="mt-4 space-y-2 text-sm text-stone-600">
            <div>
              <dt className="font-medium text-stone-900">Email</dt>
              <dd>{company.email}</dd>
            </div>
            <div>
              <dt className="font-medium text-stone-900">Phone</dt>
              <dd>{company.phone}</dd>
            </div>
            <div>
              <dt className="font-medium text-stone-900">Address</dt>
              <dd>{company.physicalAddress}</dd>
            </div>
          </dl>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
            Legal
          </p>
          <div className="mt-4 space-y-2 text-sm text-stone-700">
            {footerLinks.map((link) => (
              <div key={link.href}>
                <Link className="hover:text-stone-950" href={link.href}>
                  {link.label}
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-stone-500">
            Company
          </p>
          <dl className="mt-4 space-y-2 text-sm text-stone-600">
            <div>
              <dt className="font-medium text-stone-900">Registration</dt>
              <dd>{company.registrationNumber}</dd>
            </div>
            <div>
              <dt className="font-medium text-stone-900">Legal status</dt>
              <dd>{company.legalStatus}</dd>
            </div>
            <div>
              <dt className="font-medium text-stone-900">Website</dt>
              <dd>{stripProtocol(company.website)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </footer>
  )
}
