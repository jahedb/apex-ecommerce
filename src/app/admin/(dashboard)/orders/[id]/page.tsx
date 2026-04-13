import Link from 'next/link'
import { notFound } from 'next/navigation'

import { updateOrderStatusAction } from '@/app/admin/actions'
import { getAdminOrderById } from '@/lib/orders'
import { formatCurrency } from '@/lib/utils'

const orderStatuses = [
  'draft',
  'pending_payment',
  'paid',
  'processing',
  'ready_for_collection',
  'shipped',
  'completed',
  'cancelled',
] as const

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = await getAdminOrderById(id)

  if (!order) {
    notFound()
  }

  const items = Array.isArray(order.order_items) ? order.order_items : []

  return (
    <div className="space-y-6">
      <div>
        <Link className="text-sm font-medium text-stone-600 hover:text-stone-950" href="/admin/orders">
          Back to orders
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-stone-950">{String(order.order_number)}</h1>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <h2 className="text-xl font-semibold text-stone-950">Customer and delivery</h2>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <dt className="text-sm text-stone-500">Customer</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.customer_name)}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Email</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.customer_email)}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Phone</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.customer_phone ?? '') || 'Not captured'}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Payment provider</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.payment_provider ?? '') || 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Payment reference</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.payment_reference ?? '') || 'Not set'}</dd>
            </div>
            <div>
              <dt className="text-sm text-stone-500">Fulfilment</dt>
              <dd className="mt-1 font-medium capitalize text-stone-950">{String(order.fulfillment_type)}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-stone-500">Shipping method</dt>
              <dd className="mt-1 font-medium text-stone-950">{String(order.shipping_method_name ?? 'Not selected')}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-sm text-stone-500">Delivery address</dt>
              <dd className="mt-1 whitespace-pre-wrap font-medium text-stone-950">
                {String(order.delivery_address ?? 'Collection order')}
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <h2 className="text-xl font-semibold text-stone-950">Status</h2>
          <form action={updateOrderStatusAction.bind(null, id)} className="mt-6 space-y-4">
            <select
              className="w-full rounded-2xl border border-stone-300 px-4 py-3"
              defaultValue={String(order.status)}
              name="status"
            >
              {orderStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <button className="rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white" type="submit">
              Save status
            </button>
          </form>

          <div className="mt-8 rounded-2xl bg-stone-50 p-4">
            <div className="flex items-center justify-between text-sm text-stone-600">
              <span>Subtotal</span>
              <span>{formatCurrency(Number(order.subtotal_cents ?? 0))}</span>
            </div>
            <div className="mt-2 flex items-center justify-between text-sm text-stone-600">
              <span>Shipping</span>
              <span>{formatCurrency(Number(order.shipping_cents ?? 0))}</span>
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-stone-200 pt-3 text-base font-semibold text-stone-950">
              <span>Total</span>
              <span>{formatCurrency(Number(order.total_cents ?? 0))}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-950">Items</h2>
        <div className="mt-6 space-y-3">
          {items.map((item) => {
            const row = item as Record<string, unknown>

            return (
              <div key={String(row.id)} className="rounded-2xl border border-stone-200 p-4">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-semibold text-stone-950">{String(row.product_name)}</p>
                    <p className="mt-1 text-sm text-stone-600">{String(row.variant_label)}</p>
                  </div>
                  <p className="text-sm font-semibold text-stone-950">x{String(row.quantity)}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
