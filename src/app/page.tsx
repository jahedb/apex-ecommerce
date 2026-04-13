import type { Metadata } from 'next'
import Link from 'next/link'
import {
  BadgeCheck,
  CircleHelp,
  FileText,
  Mail,
  MessageSquareQuote,
  PackageCheck,
  Phone,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react'

import { AddToCartButton } from '@/components/add-to-cart-button'
import { CartDock } from '@/components/cart-dock'
import { QuoteRequestForm } from '@/components/quote-request-form'
import { company } from '@/lib/company'
import { getProducts } from '@/lib/products'
import { formatCurrency } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Steel Supplies Made Simple',
  description:
    'Browse steel channels, brackets, shelves, and accessories with fast guest checkout and mobile-first ordering.',
}

const trustPoints = [
  'Guest checkout only',
  'Built for mobile site orders',
  'Fast quoting and fulfilment',
]

const trustBadges = [
  { label: 'SA-built steel products', icon: BadgeCheck },
  { label: 'Secure redirect payments', icon: ShieldCheck },
  { label: 'Collection or courier', icon: Truck },
  { label: 'Manual stock checked weekly', icon: PackageCheck },
]

const faqs = [
  {
    question: 'Can I order without creating an account?',
    answer:
      'Yes. The checkout is guest-only so your team or customer can place an order quickly from a phone without managing passwords.',
  },
  {
    question: 'What if I need more than the stock available now?',
    answer:
      'The product card shows stock on hand and the fallback lead time. If you need more than current stock, the extra units move onto the shown lead time.',
  },
  {
    question: 'Do you store card details?',
    answer:
      'No. Payment is handled through redirect-based providers like PayFast or Stripe, so card data stays with the payment processor.',
  },
  {
    question: 'Can I collect instead of using a courier?',
    answer:
      'Yes. Checkout supports collection and delivery. Collection is useful for larger steel items or trade customers nearby.',
  },
]

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-')
}

export default async function Home() {
  const products = await getProducts()
  const categories = Array.from(new Set(products.map((product) => product.category)))

  return (
    <>
      <main className="pb-28">
        <section className="border-b border-stone-300 bg-stone-950 text-stone-100">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-amber-300" />
                {company.phone}
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-amber-300" />
                {company.email}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-stone-300">{company.supportHours}</span>
              <a className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-stone-950" href="#quote-request">
                Request a quote
              </a>
            </div>
          </div>
        </section>

        <section className="sticky top-0 z-40 border-b border-stone-300/80 bg-[rgba(248,244,236,0.92)] backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-500">
                {company.tradingName}
              </p>
              <p className="text-sm font-semibold text-stone-950">Steel ordering made simple</p>
            </div>

            <nav className="hidden items-center gap-4 text-sm font-medium text-stone-700 md:flex">
              <a className="hover:text-stone-950" href="#catalogue">
                Products
              </a>
              <a className="hover:text-stone-950" href="#delivery-options">
                Delivery
              </a>
              <a className="hover:text-stone-950" href="#quote-request">
                Quotes
              </a>
              <a className="hover:text-stone-950" href="#faq">
                FAQ
              </a>
              <Link className="hover:text-stone-950" href="/contact">
                Contact
              </Link>
            </nav>

            <a
              className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-900 transition hover:border-stone-500"
              href="#catalogue"
            >
              Shop now
            </a>
          </div>
        </section>

        <section className="border-b border-stone-200/80">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-8 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:px-8 lg:py-14">
            <div className="space-y-6">
              <div className="inline-flex rounded-full border border-amber-700/20 bg-amber-100 px-4 py-2 text-sm font-medium text-amber-900">
                Steel parts for sites, shops, and storerooms
              </div>

              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-stone-900 shadow-sm">
                  <ShoppingBag className="h-4 w-4 text-amber-700" />
                  Simple steel ordering for small teams and busy sites
                </div>
                <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl">
                  Order strong steel hardware without the usual back-and-forth.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-stone-700">
                  Apex Steel Works keeps buying simple: pick your size, add to cart, pay by
                  redirect, and we handle the fabrication and packing.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                  href="#catalogue"
                >
                  Shop products
                </a>
                <a
                  className="rounded-2xl border border-amber-500 bg-amber-50 px-5 py-3 text-sm font-semibold text-amber-900 transition hover:border-amber-600"
                  href="#quote-request"
                >
                  Request a quote
                </a>
                <a
                  className="rounded-2xl border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-500"
                  href="#how-it-works"
                >
                  How ordering works
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                {trustPoints.map((point) => (
                  <span
                    key={point}
                    className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm text-stone-700"
                  >
                    {point}
                  </span>
                ))}
              </div>

              <div className="grid gap-3 pt-2 sm:grid-cols-2">
                <div className="rounded-[1.5rem] border border-stone-300 bg-white p-4">
                  <p className="text-sm font-semibold text-stone-950">Need a quick answer?</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Contact {company.email} or call {company.phone} during {company.supportHours}.
                  </p>
                </div>
                <div className="rounded-[1.5rem] border border-stone-300 bg-white p-4">
                  <p className="text-sm font-semibold text-stone-950">Need legal details?</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">
                    Terms, privacy, returns, and delivery pages are linked in the footer and on the legal hub.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-stone-300 bg-[var(--surface)] p-6 shadow-[0_30px_80px_-40px_rgba(41,37,36,0.45)]">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                Quick order flow
              </p>
              <ol className="mt-6 space-y-5">
                <li className="rounded-2xl bg-white p-4">
                  <p className="text-sm font-semibold text-stone-950">1. Pick your steel part</p>
                  <p className="mt-1 text-sm text-stone-600">
                    Choose the right length and finish from the product card.
                  </p>
                </li>
                <li className="rounded-2xl bg-white p-4">
                  <p className="text-sm font-semibold text-stone-950">2. Checkout as guest</p>
                  <p className="mt-1 text-sm text-stone-600">
                    No account required. Just delivery details and email.
                  </p>
                </li>
                <li className="rounded-2xl bg-white p-4">
                  <p className="text-sm font-semibold text-stone-950">3. Pay safely by redirect</p>
                  <p className="mt-1 text-sm text-stone-600">
                    Card data stays with Stripe or PayFast, never in your database.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {trustBadges.map((badge) => {
              const Icon = badge.icon

              return (
                <div
                  key={badge.label}
                  className="rounded-[1.5rem] border border-stone-300 bg-white px-4 py-4 text-sm font-semibold text-stone-800"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5 text-amber-700" />
                    <span>{badge.label}</span>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12" id="catalogue">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                <PackageCheck className="h-4 w-4 text-amber-700" />
                Catalogue
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-stone-950">Popular steel products</h2>
            </div>
            <p className="max-w-md text-sm text-stone-600">
              Clean, fast ordering for the parts most builders and fabricators ask for first.
            </p>
          </div>

          <div className="mb-8 flex flex-wrap gap-3">
            {categories.map((category) => (
              <a
                key={category}
                className="rounded-full border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-800 transition hover:border-stone-500"
                href={`#category-${slugify(category)}`}
              >
                {category}
              </a>
            ))}
          </div>

          <div className="space-y-10">
            {categories.map((category) => {
              const groupedProducts = products.filter((product) => product.category === category)

              return (
                <section key={category} className="space-y-6" id={`category-${slugify(category)}`}>
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                      <PackageCheck className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-stone-950">{category}</h3>
                      <p className="text-sm text-stone-600">{groupedProducts.length} product options</p>
                    </div>
                  </div>

                  <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {groupedProducts.map((product) => (
                      <article
                        key={product.id}
                        className="overflow-hidden rounded-[2rem] border border-stone-300 bg-[var(--surface)] shadow-[0_20px_60px_-45px_rgba(41,37,36,0.8)]"
                      >
                        <div
                          className="aspect-[4/3] bg-cover bg-center"
                          style={{
                            backgroundImage: product.imageUrl
                              ? `linear-gradient(180deg, rgba(28,25,23,0.08), rgba(28,25,23,0.3)), url(${product.imageUrl})`
                              : 'linear-gradient(135deg, #d6d3d1, #f5f5f4)',
                          }}
                        />

                        <div className="space-y-4 p-5">
                          <div className="flex flex-wrap gap-2">
                            <span
                              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                                product.variants.some((variant) => variant.inStock && variant.stockOnHand > 0)
                                  ? 'bg-emerald-100 text-emerald-800'
                                  : 'bg-amber-100 text-amber-900'
                              }`}
                            >
                              {product.variants.some((variant) => variant.inStock && variant.stockOnHand > 0)
                                ? `${product.variants.reduce((total, variant) => total + variant.stockOnHand, 0)} units available now`
                                : 'Built to order'}
                            </span>
                            <span className="rounded-full bg-stone-200 px-3 py-1 text-xs font-semibold text-stone-700">
                              Lead time: {product.leadTime}
                            </span>
                          </div>

                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <p className="text-sm font-medium text-stone-500">{product.category}</p>
                              <h3 className="mt-1 text-xl font-semibold text-stone-950">{product.name}</h3>
                            </div>
                            <div className="rounded-2xl bg-amber-100 px-3 py-2 text-right">
                              <p className="text-xs font-medium uppercase tracking-wide text-amber-900">
                                From
                              </p>
                              <p className="text-sm font-semibold text-stone-950">
                                {formatCurrency(product.priceFromCents)}
                              </p>
                            </div>
                          </div>

                          <p className="text-sm leading-6 text-stone-700">{product.shortDescription}</p>

                          <AddToCartButton product={product} />
                        </div>
                      </article>
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8" id="delivery-options">
          <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                <Truck className="h-4 w-4 text-amber-700" />
                Delivery options
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-stone-950">
                Choose collection or courier at checkout.
              </h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                Keep the customer decision simple: collect from the workshop, or load courier
                options based on the delivery area. The final shipping price is shown before payment.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div className="rounded-[1.5rem] border border-stone-300 bg-[var(--surface)] p-5">
                <p className="text-lg font-semibold text-stone-950">Collection</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Best for nearby trade customers, bulky steel items, or urgent pickup jobs.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-stone-300 bg-[var(--surface)] p-5">
                <p className="text-lg font-semibold text-stone-950">Economy courier</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Lower-cost delivery for standard addresses where timing is flexible.
                </p>
              </div>
              <div className="rounded-[1.5rem] border border-stone-300 bg-[var(--surface)] p-5">
                <p className="text-lg font-semibold text-stone-950">Priority courier</p>
                <p className="mt-2 text-sm leading-6 text-stone-600">
                  Faster delivery when the site team needs material moving quickly.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8" id="how-it-works">
          <div className="rounded-[2rem] border border-stone-300 bg-stone-950 px-6 py-8 text-stone-100 lg:px-10">
            <div className="grid gap-6 lg:grid-cols-3">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                  <ShieldCheck className="h-4 w-4" />
                  Why it feels easy
                </p>
                <h2 className="mt-3 text-3xl font-semibold">Built for busy people on site.</h2>
              </div>
              <div className="rounded-2xl bg-white/6 p-5">
                <p className="text-lg font-semibold">No login walls</p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Customers can order immediately, which keeps mobile checkout quick and clear.
                </p>
              </div>
              <div className="rounded-2xl bg-white/6 p-5">
                <p className="text-lg font-semibold">Payment stays external</p>
                <p className="mt-2 text-sm leading-6 text-stone-300">
                  Redirect checkout means sensitive card data stays with the payment provider.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" id="quote-request">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="rounded-[2rem] border border-stone-300 bg-stone-950 p-6 text-stone-100">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-amber-300">
                <MessageSquareQuote className="h-4 w-4" />
                Request a quote
              </p>
              <h2 className="mt-3 text-3xl font-semibold">Need bulk pricing or custom details?</h2>
              <p className="mt-4 text-sm leading-7 text-stone-300">
                Use this form if you need a tailored quote, larger quantities, project-specific
                delivery planning, or products that are not obvious from the quick order cards.
              </p>
              <div className="mt-6 space-y-3 text-sm text-stone-300">
                <p>Good for multi-item jobs, repeat trade orders, and custom fabrication requests.</p>
                <p>Quote requests land in the admin dashboard so the team can follow up manually.</p>
              </div>
            </div>

            <div className="rounded-[2rem] border border-stone-300 bg-[var(--surface)] p-6 shadow-[0_20px_60px_-45px_rgba(41,37,36,0.8)]">
              <QuoteRequestForm />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8" id="faq">
          <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                <CircleHelp className="h-4 w-4 text-amber-700" />
                FAQ
              </p>
              <h2 className="mt-3 text-3xl font-semibold text-stone-950">
                Straight answers for fast-moving teams.
              </h2>
              <p className="mt-4 text-sm leading-7 text-stone-600">
                Keep the buying process simple by answering the questions customers usually ask
                before they phone or message.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-[1.5rem] border border-stone-300 bg-white p-5"
                >
                  <summary className="cursor-pointer list-none text-base font-semibold text-stone-950">
                    {item.question}
                  </summary>
                  <p className="mt-3 text-sm leading-7 text-stone-600">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] border border-stone-300 bg-white px-6 py-8 lg:px-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
                  <FileText className="h-4 w-4 text-amber-700" />
                  Ready to order?
                </p>
                <h2 className="mt-3 text-3xl font-semibold text-stone-950">
                  Pick a product and keep the job moving.
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-stone-600">
                  The store is built for quick trade ordering: choose the variant, see availability,
                  pick collection or courier, and move straight to checkout.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  className="rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
                  href="#catalogue"
                >
                  Browse products
                </a>
                <Link
                  className="rounded-2xl border border-stone-300 px-5 py-3 text-sm font-semibold text-stone-900 transition hover:border-stone-500"
                  href="/contact"
                >
                  Contact us
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <CartDock />
    </>
  )
}
