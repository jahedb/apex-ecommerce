import Link from 'next/link'

import { getAdminOrders } from '@/lib/orders'
import { formatCurrency } from '@/lib/utils'

const statuses = [
  'all',
  'pending_payment',
  'paid',
  'processing',
  'ready_for_collection',
  'shipped',
  'completed',
  'cancelled',
] as const

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; q?: string }>
}) {
  const params = await searchParams
  const selectedStatus = params.status ?? 'all'
  const searchQuery = params.q ?? ''
  const orders = await getAdminOrders({ status: selectedStatus, query: searchQuery })

  return (
    <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-stone-950">Orders</h1>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Review guest checkouts, selected shipping methods, and fulfilment progress.
          </p>
        </div>
        <p className="text-sm text-stone-500">{orders.length} stored</p>
      </div>

      <form className="mt-6 grid gap-3 rounded-[1.5rem] border border-stone-200 bg-stone-50 p-4 md:grid-cols-[0.8fr_1.2fr_auto]">
        <select
          className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm"
          defaultValue={selectedStatus}
          name="status"
        >
          {statuses.map((status) => (
            <option key={status} value={status}>
              {status === 'all' ? 'All statuses' : status}
            </option>
          ))}
        </select>
        <input
          className="rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm"
          defaultValue={searchQuery}
          name="q"
          placeholder="Search order number or email"
        />
        <button className="rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white" type="submit">
          Filter
        </button>
      </form>

      <div className="mt-6 space-y-3">
        {orders.map((order) => (
          <Link
            key={order.id}
            className="flex items-center justify-between rounded-2xl border border-stone-200 p-4 transition hover:border-stone-400"
            href={`/admin/orders/${order.id}`}
          >
            <div>
              <p className="font-semibold text-stone-950">{order.orderNumber}</p>
              <p className="mt-1 text-sm text-stone-600">
                {order.customerName} • {order.fulfillmentType} • {order.status}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold text-stone-950">{formatCurrency(order.totalCents)}</p>
              <p className="mt-1 text-xs text-stone-500">{order.shippingMethodName ?? 'No shipping method yet'}</p>
            </div>
          </Link>
        ))}

        {orders.length === 0 ? (
          <p className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
            No orders matched that filter yet.
          </p>
        ) : null}
      </div>
    </section>
  )
}
