import Link from 'next/link'

import { createProductAction } from '@/app/admin/actions'
import { getAdminProducts } from '@/lib/products'
import { formatCurrency } from '@/lib/utils'

function getNotice(searchParams: { created?: string; error?: string }) {
  if (searchParams.created) {
    return { tone: 'success', message: 'Product created successfully.' }
  }

  if (searchParams.error) {
    return { tone: 'error', message: 'We could not save that product. Check the form and try again.' }
  }

  return null
}

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ created?: string; error?: string }>
}) {
  const [products, params] = await Promise.all([getAdminProducts(), searchParams])
  const notice = getNotice(params)

  return (
    <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <h2 className="text-2xl font-semibold text-stone-950">Add product</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Create a product first, then add its variants on the product detail screen.
        </p>

        {notice ? (
          <div
            className={`mt-6 rounded-2xl p-4 text-sm ${
              notice.tone === 'success' ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'
            }`}
          >
            {notice.message}
          </div>
        ) : null}

        <form action={createProductAction} className="mt-8 space-y-4">
          <input name="name" placeholder="Product name" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <input name="slug" placeholder="product-slug" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <input name="category" placeholder="Category" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <input name="leadTime" placeholder="Ready in 2 to 5 working days" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <input name="imageUrl" placeholder="https://..." className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <input name="sortOrder" defaultValue="0" min="0" type="number" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <textarea name="shortDescription" placeholder="Short card description" required className="min-h-24 w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <textarea name="description" placeholder="Full product description" required className="min-h-32 w-full rounded-2xl border border-stone-300 px-4 py-3" />
          <label className="flex items-center gap-3 text-sm text-stone-700">
            <input defaultChecked name="isActive" type="checkbox" />
            Product is active on storefront
          </label>
          <button className="w-full rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white" type="submit">
            Create product
          </button>
        </form>
      </section>

      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-stone-950">Products</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">Edit catalogue copy, pricing, and variants.</p>
          </div>
          <p className="text-sm text-stone-500">{products.length} total</p>
        </div>

        <div className="mt-6 space-y-3">
          {products.map((product) => (
            <Link
              key={product.id}
              className="flex items-center justify-between rounded-2xl border border-stone-200 p-4 transition hover:border-stone-400"
              href={`/admin/products/${product.id}`}
            >
              <div>
                <p className="font-semibold text-stone-950">{product.name}</p>
                <p className="mt-1 text-sm text-stone-600">
                  {product.category} • {product.variants.length} variants
                </p>
                <p className="mt-1 text-xs text-stone-500">
                  {product.variants.reduce((total, variant) => total + variant.stockOnHand, 0)} units on hand
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-stone-950">
                  {formatCurrency(product.priceFromCents)}
                </p>
                <p className="mt-1 text-xs text-stone-500">{product.isActive ? 'Live' : 'Hidden'}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
