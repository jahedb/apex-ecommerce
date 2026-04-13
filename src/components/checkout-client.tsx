'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { startTransition, useEffect, useMemo, useState } from 'react'
import {
  BadgeCheck,
  MapPinned,
  ShieldCheck,
  ShoppingCart,
  Store,
  Truck,
  User,
} from 'lucide-react'

import { clearCart, getCartCount, getCartTotal, readCart, type CartItem } from '@/lib/cart'
import { formatCurrency } from '@/lib/utils'

type ShippingOption = {
  code: string
  name: string
  provider: 'collection' | 'manual' | 'courier-guy'
  serviceLevel: string
  description: string
  priceCents: number
  estimatedDays: string
  available: boolean
}

function getInitialCart() {
  const items = readCart()

  return {
    items,
    count: getCartCount(items),
    subtotal: getCartTotal(items),
  }
}

const checkoutHighlights = [
  { icon: User, label: 'Guest checkout' },
  { icon: Truck, label: 'Choose collection or courier' },
  { icon: ShieldCheck, label: 'Secure redirect payment' },
]

export function CheckoutClient() {
  const router = useRouter()
  const [{ items, count, subtotal }, setCart] = useState(() => getInitialCart())
  const [customerName, setCustomerName] = useState('')
  const [customerEmail, setCustomerEmail] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [fulfillmentType, setFulfillmentType] = useState<'collection' | 'delivery'>('collection')
  const [city, setCity] = useState('')
  const [suburb, setSuburb] = useState('')
  const [postalCode, setPostalCode] = useState('')
  const [shippingOptions, setShippingOptions] = useState<ShippingOption[]>([
    {
      code: 'collection',
      name: 'Collect from workshop',
      provider: 'collection',
      serviceLevel: 'Collection',
      description: 'Pick up once fabrication is complete.',
      priceCents: 0,
      estimatedDays: 'Ready according to product lead time',
      available: true,
    },
  ])
  const [selectedShippingCode, setSelectedShippingCode] = useState('collection')
  const [shippingError, setShippingError] = useState('')
  const [loadingQuotes, setLoadingQuotes] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const selectedShippingOption =
    shippingOptions.find((option) => option.code === selectedShippingCode) ?? shippingOptions[0]

  const total = subtotal + (selectedShippingOption?.priceCents ?? 0)

  useEffect(() => {
    function syncCart() {
      setCart(getInitialCart())
    }

    syncCart()
    window.addEventListener('storage', syncCart)
    window.addEventListener('cart:updated', syncCart)

    return () => {
      window.removeEventListener('storage', syncCart)
      window.removeEventListener('cart:updated', syncCart)
    }
  }, [])

  const estimatedDelivery = useMemo(() => {
    if (selectedShippingOption) {
      return selectedShippingOption.estimatedDays
    }

    return 'Choose a shipping option'
  }, [selectedShippingOption])

  const canSubmit =
    Boolean(customerName && customerEmail && customerPhone) &&
    Boolean(selectedShippingOption) &&
    (fulfillmentType === 'collection' ||
      Boolean(deliveryAddress && city && postalCode && selectedShippingCode))

  async function loadShippingOptions(nextFulfillmentType: 'collection' | 'delivery') {
    if (items.length === 0) {
      return
    }

    if (nextFulfillmentType === 'collection') {
      const collectionOption: ShippingOption = {
        code: 'collection',
        name: 'Collect from workshop',
        provider: 'collection',
        serviceLevel: 'Collection',
        description: 'Pick up once fabrication is complete.',
        priceCents: 0,
        estimatedDays: 'Ready according to product lead time',
        available: true,
      }

      setShippingOptions([collectionOption])
      setSelectedShippingCode(collectionOption.code)
      setShippingError('')
      return
    }

    setLoadingQuotes(true)
    setShippingError('')

    try {
      const response = await fetch('/api/shipping/quote', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          fulfillmentType: nextFulfillmentType,
          city,
          suburb,
          postalCode,
          items,
        }),
      })

      const payload = (await response.json()) as {
        error?: string
        options?: ShippingOption[]
      }

      if (!response.ok || !payload.options?.length) {
        setShippingError(payload.error ?? 'No courier options are available for that address yet.')
        setShippingOptions([])
        return
      }

      setShippingOptions(payload.options)
      setSelectedShippingCode(payload.options[0].code)
    } catch {
      setShippingError('We could not reach the shipping service right now.')
      setShippingOptions([])
    } finally {
      setLoadingQuotes(false)
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitError('')
    setIsSubmitting(true)

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          customerName,
          customerEmail,
          customerPhone,
          fulfillmentType,
          shippingMethodCode: selectedShippingCode,
          deliveryAddress,
          city,
          suburb,
          postalCode,
          notes,
          items,
        }),
      })

      const payload = (await response.json()) as {
        error?: string
        order?: {
          id: string
          orderNumber: string
        }
      }

      if (!response.ok || !payload.order) {
        setSubmitError(payload.error ?? 'We could not save your order.')
        return
      }

      clearCart()
      setCart({ items: [], count: 0, subtotal: 0 })

      // Save order ID for payment completion page
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('lastOrderId', payload.order.id)
      }

      router.push(
        `/checkout/success?order=${encodeURIComponent(payload.order.orderNumber)}&orderId=${encodeURIComponent(payload.order.id)}`
      )
    } catch {
      setSubmitError('We could not save your order right now.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (count === 0) {
    return (
      <div className="rounded-[2rem] border border-stone-300 bg-white p-8 text-center">
        <h2 className="text-2xl font-semibold text-stone-950">Your cart is empty</h2>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          Pick your steel parts first, then come back here for delivery details and payment.
        </p>
        <Link
          className="mt-6 inline-flex rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-stone-800"
          href="/"
        >
          Back to catalogue
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-3 md:grid-cols-3">
        {checkoutHighlights.map((item) => {
          const Icon = item.icon
          return (
            <div key={item.label} className="rounded-[1.5rem] border border-stone-300 bg-white px-4 py-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                  <Icon className="h-4 w-4" />
                </div>
                <p className="text-sm font-semibold text-stone-900">{item.label}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <section className="rounded-[2rem] border border-stone-300 bg-white p-6 sm:p-8">
          <div className="mb-8">
            <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
              <ShoppingCart className="h-4 w-4 text-amber-700" />
              Checkout details
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-stone-950">Guest checkout</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
              Capture customer details, choose delivery, and save the order before redirecting to payment.
            </p>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                  <User className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-stone-950">Customer details</h3>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-stone-700">Full name</span>
                  <input
                    className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setCustomerName(event.target.value)}
                    placeholder="John Builder"
                    required
                    type="text"
                    value={customerName}
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-stone-700">Email</span>
                  <input
                    className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setCustomerEmail(event.target.value)}
                    placeholder="john@example.com"
                    required
                    type="email"
                    value={customerEmail}
                  />
                </label>

                <label className="block sm:col-span-2">
                  <span className="mb-2 block text-sm font-medium text-stone-700">Phone number</span>
                  <input
                    className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setCustomerPhone(event.target.value)}
                    placeholder="071 234 5678"
                    required
                    type="tel"
                    value={customerPhone}
                  />
                </label>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                  <Truck className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-stone-950">Delivery method</h3>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-stone-300 p-4">
                  <input
                    checked={fulfillmentType === 'collection'}
                    name="fulfillmentType"
                    onChange={() => {
                      setFulfillmentType('collection')
                      startTransition(() => {
                        void loadShippingOptions('collection')
                      })
                    }}
                    type="radio"
                  />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-stone-950">
                      <Store className="h-4 w-4 text-amber-700" />
                      Collection
                    </span>
                    <span className="mt-1 block text-sm text-stone-600">
                      Free pickup from the workshop once the order is ready.
                    </span>
                  </span>
                </label>

                <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-stone-300 p-4">
                  <input
                    checked={fulfillmentType === 'delivery'}
                    name="fulfillmentType"
                    onChange={() => {
                      setFulfillmentType('delivery')
                      setSelectedShippingCode('')
                    }}
                    type="radio"
                  />
                  <span>
                    <span className="flex items-center gap-2 font-semibold text-stone-950">
                      <Truck className="h-4 w-4 text-amber-700" />
                      Courier delivery
                    </span>
                    <span className="mt-1 block text-sm text-stone-600">
                      Load courier options for the delivery area before payment.
                    </span>
                  </span>
                </label>
              </div>

              {fulfillmentType === 'delivery' ? (
                <div className="grid gap-3 rounded-[1.5rem] border border-stone-200 bg-stone-50 p-4 sm:grid-cols-3">
                  <input
                    className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setSuburb(event.target.value)}
                    placeholder="Suburb"
                    value={suburb}
                  />
                  <input
                    className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setCity(event.target.value)}
                    placeholder="City"
                    value={city}
                  />
                  <input
                    className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none transition focus:border-stone-500"
                    onChange={(event) => setPostalCode(event.target.value)}
                    placeholder="Postal code"
                    value={postalCode}
                  />
                  <div className="sm:col-span-3">
                    <button
                      className="rounded-2xl bg-amber-500 px-4 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400 disabled:opacity-60"
                      disabled={loadingQuotes || !city || !postalCode}
                      onClick={(event) => {
                        event.preventDefault()
                        startTransition(() => {
                          void loadShippingOptions('delivery')
                        })
                      }}
                      type="button"
                    >
                      {loadingQuotes ? 'Loading courier options...' : 'Load courier options'}
                    </button>
                  </div>
                </div>
              ) : null}

              {shippingError ? (
                <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-900">{shippingError}</div>
              ) : null}

              <div className="space-y-3">
                {shippingOptions.map((option) => (
                  <label
                    key={option.code}
                    className="flex cursor-pointer items-start justify-between gap-4 rounded-2xl border border-stone-300 p-4"
                  >
                    <div className="flex items-start gap-3">
                      <input
                        checked={selectedShippingCode === option.code}
                        name="shippingOption"
                        onChange={() => setSelectedShippingCode(option.code)}
                        type="radio"
                      />
                      <div>
                        <p className="font-semibold text-stone-950">{option.name}</p>
                        <p className="mt-1 text-sm text-stone-600">{option.description}</p>
                        <p className="mt-1 text-xs uppercase tracking-wide text-stone-500">
                          {option.provider} • {option.estimatedDays}
                        </p>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-stone-950">{formatCurrency(option.priceCents)}</p>
                  </label>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                  <MapPinned className="h-4 w-4" />
                </div>
                <h3 className="text-lg font-semibold text-stone-950">Address and notes</h3>
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-stone-700">Delivery address</span>
                <textarea
                  className="min-h-28 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
                  onChange={(event) => setDeliveryAddress(event.target.value)}
                  placeholder="Street, suburb, city"
                  required={fulfillmentType === 'delivery'}
                  value={deliveryAddress}
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-stone-700">Order notes</span>
                <textarea
                  className="min-h-24 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-stone-500"
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Gate code, collection note, cutting instructions"
                  value={notes}
                />
              </label>
            </div>

            {submitError ? (
              <div className="rounded-2xl bg-rose-50 p-4 text-sm leading-6 text-rose-900">
                {submitError}
              </div>
            ) : null}

            <div className="rounded-2xl bg-amber-50 p-4 text-sm leading-6 text-amber-950">
              Orders are saved before payment so the admin team can track them, confirm shipping,
              and reconcile payment status cleanly.
            </div>

            <div>
              <button
                className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-800 disabled:opacity-60"
                disabled={!canSubmit || isSubmitting}
                type="submit"
              >
                {isSubmitting ? 'Saving order...' : 'Save order and continue'}
              </button>
            </div>
          </form>
        </section>

        <aside className="space-y-6">
          <div className="rounded-[2rem] border border-stone-300 bg-[var(--surface)] p-6 sm:p-8">
            <div className="flex items-center gap-3">
              <div className="rounded-full bg-amber-100 p-2 text-amber-800">
                <BadgeCheck className="h-4 w-4" />
              </div>
              <h2 className="text-2xl font-semibold text-stone-950">Order summary</h2>
            </div>

            <div className="mt-6 space-y-4">
              {items.map((item: CartItem) => (
                <div
                  key={`${item.productId}-${item.variantId}`}
                  className="rounded-2xl border border-stone-200 bg-white p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-semibold text-stone-950">{item.name}</p>
                      <p className="mt-1 text-sm text-stone-600">{item.variantLabel}</p>
                    </div>
                    <p className="text-sm font-semibold text-stone-950">x{item.quantity}</p>
                  </div>
                  <p className="mt-3 text-sm text-stone-700">{formatCurrency(item.unitPriceCents)}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 space-y-3 rounded-2xl bg-white p-4">
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Items</span>
                <span>{count}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Subtotal</span>
                <span>{formatCurrency(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Shipping</span>
                <span>{formatCurrency(selectedShippingOption?.priceCents ?? 0)}</span>
              </div>
              <div className="flex items-center justify-between text-sm text-stone-600">
                <span>Estimated delivery</span>
                <span>{estimatedDelivery}</span>
              </div>
              <div className="flex items-center justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-950">
                <span>Total</span>
                <span>{formatCurrency(total)}</span>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-stone-500">
              Checkout notes
            </p>
            <div className="mt-4 space-y-3 text-sm leading-6 text-stone-600">
              <p>1. Save the order first so the team can track it immediately.</p>
              <p>2. Redirect payment keeps sensitive card details off your database.</p>
              <p>3. Collection and courier remain flexible until payment goes live.</p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
