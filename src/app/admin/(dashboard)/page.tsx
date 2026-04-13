import Link from 'next/link'

import { getAdminOrders } from '@/lib/orders'
import { getAdminProducts, getStockDashboard } from '@/lib/products'
import { formatCurrency } from '@/lib/utils'

export default async function AdminDashboardPage() {
  const [products, orders, stock] = await Promise.all([
    getAdminProducts(),
    getAdminOrders(),
    getStockDashboard(),
  ])
  const activeProducts = products.filter((product) => product.isActive).length
  const revenuePipeline = orders.reduce((total, order) => total + order.totalCents, 0)

  return (
    <div className="space-y-8">
      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Products</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{products.length}</p>
          <p className="mt-2 text-sm text-stone-600">{activeProducts} currently live on the store</p>
        </div>
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Orders</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{orders.length}</p>
          <p className="mt-2 text-sm text-stone-600">Tracks guest checkout orders and fulfilment</p>
        </div>
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Order value pipeline</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{formatCurrency(revenuePipeline)}</p>
          <p className="mt-2 text-sm text-stone-600">Total value currently stored in orders</p>
        </div>
        <Link href="/admin/stock" className="rounded-[2rem] border border-stone-300 bg-white p-6 transition hover:border-stone-500">
          <p className="text-sm text-stone-500">Stock checks due</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{stock.stale.length}</p>
          <p className="mt-2 text-sm text-stone-600">
            {stock.lowStock.length} low stock • {stock.outOfStock.length} out of stock
          </p>
        </Link>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-stone-950">Latest orders</h2>
              <p className="mt-1 text-sm text-stone-600">Review shipping selection and progress statuses.</p>
            </div>
            <Link className="text-sm font-semibold text-stone-700 hover:text-stone-950" href="/admin/orders">
              View all
            </Link>
          </div>

          <div className="mt-6 space-y-3">
            {orders.slice(0, 5).map((order) => (
              <Link
                key={order.id}
                className="flex items-center justify-between rounded-2xl border border-stone-200 p-4 transition hover:border-stone-400"
                href={`/admin/orders/${order.id}`}
              >
                <div>
                  <p className="font-semibold text-stone-950">{order.orderNumber}</p>
                  <p className="mt-1 text-sm text-stone-600">
                    {order.customerName} • {order.status}
                  </p>
                </div>
                <p className="text-sm font-semibold text-stone-950">{formatCurrency(order.totalCents)}</p>
              </Link>
            ))}

            {orders.length === 0 ? (
              <p className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
                Orders will appear here once checkout is connected to order creation.
              </p>
            ) : null}
          </div>
        </div>

        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-stone-950">Product management</h2>
              <p className="mt-1 text-sm text-stone-600">Create products, tune pricing, and manage live variants.</p>
            </div>
            <Link className="text-sm font-semibold text-stone-700 hover:text-stone-950" href="/admin/products">
              Open products
            </Link>
          </div>

          <div className="mt-6 space-y-3">
            {products.slice(0, 5).map((product) => (
              <Link
                key={product.id}
                className="flex items-center justify-between rounded-2xl border border-stone-200 p-4 transition hover:border-stone-400"
                href={`/admin/products/${product.id}`}
              >
                <div>
                  <p className="font-semibold text-stone-950">{product.name}</p>
                  <p className="mt-1 text-sm text-stone-600">
                    {product.variants.length} variants • {product.category}
                  </p>
                </div>
                <p className="text-sm font-semibold text-stone-950">
                  {product.isActive ? 'Live' : 'Hidden'}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-stone-950">Stock to review</h2>
            <p className="mt-1 text-sm text-stone-600">
              Quick visibility for a small team before orders start piling up.
            </p>
          </div>
          <Link className="text-sm font-semibold text-stone-700 hover:text-stone-950" href="/admin/stock">
            Open stock control
          </Link>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {stock.lowStock.slice(0, 6).map((item) => (
            <div key={item.variantId} className="rounded-2xl border border-stone-200 p-4">
              <p className="font-semibold text-stone-950">{item.productName}</p>
              <p className="mt-1 text-sm text-stone-600">{item.variantLabel}</p>
              <p className="mt-3 text-sm font-semibold text-amber-700">{item.stockOnHand} on hand</p>
            </div>
          ))}

          {stock.lowStock.length === 0 ? (
            <p className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
              No low-stock variants right now.
            </p>
          ) : null}
        </div>
      </section>
    </div>
  )
}
