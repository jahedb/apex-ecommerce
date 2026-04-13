import Link from 'next/link'

import { updateVariantStockAction } from '@/app/admin/actions'
import { getStockDashboard } from '@/lib/products'

function Notice({ saved, error }: { saved?: string; error?: string }) {
  if (!saved && !error) {
    return null
  }

  return (
    <div
      className={`rounded-2xl p-4 text-sm ${
        error ? 'bg-rose-50 text-rose-900' : 'bg-emerald-50 text-emerald-900'
      }`}
    >
      {error ? 'We could not update that stock record.' : 'Stock updated successfully.'}
    </div>
  )
}

function StockRow({
  item,
}: {
  item: Awaited<ReturnType<typeof getStockDashboard>>['variants'][number]
}) {
  return (
    <form
      action={updateVariantStockAction.bind(null, item.variantId)}
      className="grid gap-3 rounded-2xl border border-stone-200 bg-white p-4 lg:grid-cols-[1.3fr_1.2fr_0.6fr_1fr_auto]"
    >
      <div>
        <p className="font-semibold text-stone-950">{item.productName}</p>
        <p className="mt-1 text-sm text-stone-600">
          {item.variantLabel}
          {item.sku ? ` • ${item.sku}` : ''}
        </p>
      </div>
      <input type="hidden" name="productId" value={item.productId} />
      <input
        className="rounded-2xl border border-stone-300 px-4 py-3 text-sm"
        defaultValue={item.outOfStockLeadTime}
        name="outOfStockLeadTime"
      />
      <input
        className="rounded-2xl border border-stone-300 px-4 py-3 text-sm"
        defaultValue={item.stockOnHand}
        min="0"
        name="stockOnHand"
        type="number"
      />
      <div className="rounded-2xl bg-stone-50 px-4 py-3 text-sm text-stone-600">
        {item.stockUpdatedAt
          ? `Updated ${new Date(item.stockUpdatedAt).toLocaleDateString()}`
          : 'Never updated'}
      </div>
      <button className="rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white" type="submit">
        Save
      </button>
    </form>
  )
}

export default async function AdminStockPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>
}) {
  const [{ saved, error }, stock] = await Promise.all([searchParams, getStockDashboard()])

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold text-stone-950">Stock control</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
            Simple weekly stock checks for a small launch team. Update what is on hand and the lead
            time to use when stock runs out.
          </p>
        </div>
        <Link className="rounded-2xl border border-stone-300 px-4 py-3 text-sm font-semibold text-stone-900" href="/admin/products">
          Open products
        </Link>
      </div>

      <Notice saved={saved} error={error} />

      <section className="grid gap-4 md:grid-cols-4">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Tracked variants</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{stock.totalVariants}</p>
        </div>
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Low stock</p>
          <p className="mt-3 text-3xl font-semibold text-amber-700">{stock.lowStock.length}</p>
          <p className="mt-2 text-sm text-stone-600">5 units or fewer on hand</p>
        </div>
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Out of stock</p>
          <p className="mt-3 text-3xl font-semibold text-rose-700">{stock.outOfStock.length}</p>
          <p className="mt-2 text-sm text-stone-600">Customers will see fallback lead time</p>
        </div>
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <p className="text-sm text-stone-500">Needs weekly check</p>
          <p className="mt-3 text-3xl font-semibold text-stone-950">{stock.stale.length}</p>
          <p className="mt-2 text-sm text-stone-600">Older than 7 days or never updated</p>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-[2rem] border border-stone-300 bg-white p-6 xl:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-stone-950">Needs attention</h2>
              <p className="mt-1 text-sm text-stone-600">
                Focus here first during your weekly stock update.
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-3">
            {[...stock.outOfStock, ...stock.lowStock.filter((item) => item.stockOnHand > 0)]
              .slice(0, 12)
              .map((item) => (
                <StockRow key={item.variantId} item={item} />
              ))}

            {stock.outOfStock.length === 0 && stock.lowStock.length === 0 ? (
              <p className="rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
                Nothing urgent right now. Your main task is to keep weekly counts fresh.
              </p>
            ) : null}
          </div>
        </div>

        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <h2 className="text-xl font-semibold text-stone-950">Weekly checklist</h2>
          <div className="mt-6 space-y-3 text-sm leading-6 text-stone-600">
            <p>1. Count the fast-moving variants first.</p>
            <p>2. Update low or empty stock before opening daily orders.</p>
            <p>3. Confirm the fallback lead time is realistic for each out-of-stock variant.</p>
            <p>4. Keep the last update date fresh at least once every 7 days.</p>
          </div>

          <div className="mt-8 rounded-2xl bg-stone-50 p-4 text-sm text-stone-600">
            Tiny-team rule: do not aim for perfect live inventory. Aim for honest “available now”
            versus “needs lead time”.
          </div>
        </div>
      </section>

      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-stone-950">All variants</h2>
            <p className="mt-1 text-sm text-stone-600">
              Use this when you want to sweep through the whole catalogue.
            </p>
          </div>
          <p className="text-sm text-stone-500">{stock.variants.length} variants</p>
        </div>

        <div className="mt-6 space-y-3">
          {stock.variants.map((item) => (
            <StockRow key={item.variantId} item={item} />
          ))}
        </div>
      </section>
    </div>
  )
}
