import { Mail, MapPinned, Phone } from 'lucide-react'

import { getAdminQuoteRequests } from '@/lib/quotes'

export default async function AdminQuotesPage() {
  const quotes = await getAdminQuoteRequests()

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-3xl font-semibold text-stone-950">Quote requests</h1>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Requests from customers who need pricing help, bulk quantities, or custom specs.
        </p>
      </div>

      <div className="space-y-4">
        {quotes.map((quote) => (
          <article key={quote.id} className="rounded-[2rem] border border-stone-300 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-stone-950">
                  {quote.projectName || quote.fullName}
                </h2>
                <p className="mt-1 text-sm text-stone-600">
                  {quote.companyName || 'No company name provided'} • {new Date(quote.createdAt).toLocaleString()}
                </p>
              </div>
              <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-900">
                {quote.status}
              </span>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-3">
              <p className="flex items-center gap-2 text-sm text-stone-700">
                <Mail className="h-4 w-4" />
                {quote.email}
              </p>
              <p className="flex items-center gap-2 text-sm text-stone-700">
                <Phone className="h-4 w-4" />
                {quote.phone}
              </p>
              <p className="flex items-center gap-2 text-sm text-stone-700">
                <MapPinned className="h-4 w-4" />
                {quote.projectLocation || 'No location provided'}
              </p>
            </div>

            <div className="mt-5 rounded-2xl bg-stone-50 p-4 text-sm leading-6 text-stone-700">
              {quote.requestDetails}
            </div>
          </article>
        ))}

        {quotes.length === 0 ? (
          <p className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
            Quote requests will appear here once customers use the homepage quote form.
          </p>
        ) : null}
      </div>
    </section>
  )
}
