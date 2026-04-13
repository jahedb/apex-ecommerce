import Link from 'next/link'
import { notFound } from 'next/navigation'

import { createVariantAction, updateProductAction, updateVariantAction } from '@/app/admin/actions'
import { getAdminProductById } from '@/lib/products'

function Notice({ searchParams }: { searchParams: { [key: string]: string | undefined } }) {
  const hasSuccess = searchParams.saved || searchParams.created || searchParams.variant || searchParams['variant-saved']
  const hasError = searchParams.error

  if (!hasSuccess && !hasError) {
    return null
  }

  const className = hasError ? 'bg-rose-50 text-rose-900' : 'bg-emerald-50 text-emerald-900'
  const message = hasError
    ? 'We could not save those changes.'
    : 'Changes saved successfully.'

  return <div className={`rounded-2xl p-4 text-sm ${className}`}>{message}</div>
}

export default async function AdminProductDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>
  searchParams: Promise<Record<string, string | undefined>>
}) {
  const { id } = await params
  const [product, resolvedSearchParams] = await Promise.all([getAdminProductById(id), searchParams])

  if (!product) {
    notFound()
  }

  const updateAction = updateProductAction.bind(null, product.id)

  return (
    <div className="space-y-6">
      <div>
        <Link className="text-sm font-medium text-stone-600 hover:text-stone-950" href="/admin/products">
          Back to products
        </Link>
        <h1 className="mt-3 text-3xl font-semibold text-stone-950">{product.name}</h1>
      </div>

      <Notice searchParams={resolvedSearchParams} />

      <section className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
        <form action={updateAction} className="rounded-[2rem] border border-stone-300 bg-white p-6 space-y-4">
          <h2 className="text-xl font-semibold text-stone-950">Product details</h2>
          <div>
            <input name="name" placeholder="e.g., Steel Roofing Sheets" defaultValue={product.name} required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Product name visible to customers</p>
          </div>
          <div>
            <input name="slug" placeholder="steel-roofing-sheets" defaultValue={product.slug} required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">URL-friendly name (lowercase, hyphens)</p>
          </div>
          <div>
            <input name="category" placeholder="e.g., Roofing, Cladding, Fasteners" defaultValue={product.category} required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Product category for filtering</p>
          </div>
          <div>
            <input name="leadTime" placeholder="e.g., Same day" defaultValue={product.leadTime} required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Default lead time if in stock</p>
          </div>
          <div>
            <input name="imageUrl" placeholder="https://example.com/image.jpg" defaultValue={product.imageUrl ?? ''} className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Full URL to product image</p>
          </div>
          <div>
            <input name="sortOrder" placeholder="0" defaultValue={product.sortOrder} min="0" type="number" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Display order (lower = appears first)</p>
          </div>
          <div>
            <textarea name="shortDescription" placeholder="Brief one-line description for listings" defaultValue={product.shortDescription} required className="min-h-24 w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Appears in product listings (max 160 chars)</p>
          </div>
          <div>
            <textarea name="description" placeholder="Full details, specifications, uses..." defaultValue={product.description ?? ''} required className="min-h-40 w-full rounded-2xl border border-stone-300 px-4 py-3" />
            <p className="mt-1 text-xs text-stone-500">Detailed product description shown on product page</p>
          </div>
          <label className="flex items-center gap-3 text-sm text-stone-700">
            <input defaultChecked={product.isActive} name="isActive" type="checkbox" />
            Product is live on storefront
          </label>
          <button className="rounded-2xl bg-stone-950 px-4 py-3 text-sm font-semibold text-white" type="submit">
            Save product
          </button>
        </form>

        <div className="rounded-[2rem] border border-stone-300 bg-white p-6">
          <h2 className="text-xl font-semibold text-stone-950">Add variant</h2>
          <p className="mt-2 text-sm leading-6 text-stone-600">
            Update stock on hand manually once a week so the storefront stays honest about availability.
          </p>
          <form action={createVariantAction.bind(null, product.id)} className="mt-6 space-y-4">
            <div>
              <input name="sku" placeholder="SKU-001" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Unique stock keeping unit code</p>
            </div>
            <div>
              <input name="optionLabel" placeholder="2.0m / Galvanised" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Variant name shown to customers (e.g., size, color)</p>
            </div>
            <div>
              <input name="length" placeholder="e.g., 2.0m or 6m" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Optional: Sheet or coil length</p>
            </div>
            <div>
              <input name="finish" placeholder="e.g., Galvanised, Powder coated" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Optional: Surface finish type</p>
            </div>
            <div>
              <input name="priceCents" placeholder="e.g., 12999 for R129.99" min="0" required type="number" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Price in cents (1000 = R10.00). Do NOT include decimals.</p>
            </div>
            <div>
              <input name="weightKg" placeholder="e.g., 2.5" min="0" step="0.01" required type="number" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Weight in kilograms for shipping calculations</p>
            </div>
            <div>
              <input name="stockOnHand" placeholder="0" min="0" defaultValue="0" required type="number" className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Units available now (check warehouse count)</p>
            </div>
            <div>
              <input name="outOfStockLeadTime" placeholder="Ready in 5 to 7 working days" defaultValue="Ready in 5 to 7 working days" required className="w-full rounded-2xl border border-stone-300 px-4 py-3" />
              <p className="mt-1 text-xs text-stone-500">Delivery time if customer orders and item is out of stock</p>
            </div>
            <label className="flex items-center gap-3 text-sm text-stone-700">
              <input defaultChecked name="inStock" type="checkbox" />
              In stock (uncheck if warehouse is empty)
            </label>
            <label className="flex items-center gap-3 text-sm text-stone-700">
              <input defaultChecked name="isActive" type="checkbox" />
              Active variant (uncheck to hide from store)
            </label>
            <button className="rounded-2xl bg-amber-500 px-4 py-3 text-sm font-semibold text-stone-950" type="submit">
              Add variant
            </button>
          </form>
        </div>
      </section>

      <section className="rounded-[2rem] border border-stone-300 bg-white p-6">
        <h2 className="text-xl font-semibold text-stone-950">Variants</h2>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Keep this up to date weekly. If a customer wants more than what is on hand, the storefront shows the fallback lead time.
        </p>
        <div className="mt-6 space-y-4">
          {product.variants.map((variant) => (
            <form
              key={variant.id}
              action={updateVariantAction.bind(null, variant.id, product.id)}
              className="space-y-3 rounded-2xl border border-stone-200 p-4"
            >
              <div className="grid gap-3 lg:grid-cols-7">
                <div>
                  <input name="sku" defaultValue={variant.sku ?? ''} placeholder="SKU-001" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">SKU</p>
                </div>
                <div className="lg:col-span-2">
                  <input name="optionLabel" defaultValue={variant.label} placeholder="2.0m / Galvanised" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">Variant name</p>
                </div>
                <div>
                  <input name="length" defaultValue={variant.length ?? ''} placeholder="2.0m" className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">Length</p>
                </div>
                <div>
                  <input name="finish" defaultValue={variant.finish ?? ''} placeholder="Galvanised" className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">Finish</p>
                </div>
                <div>
                  <input name="priceCents" defaultValue={variant.priceCents} placeholder="12999" min="0" type="number" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">Price (cents)</p>
                </div>
                <div>
                  <input name="weightKg" defaultValue={variant.weightKg ?? 0} placeholder="2.5" min="0" step="0.01" type="number" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">Weight (kg)</p>
                </div>
                <div>
                  <input name="stockOnHand" defaultValue={variant.stockOnHand} placeholder="0" min="0" type="number" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                  <p className="mt-1 text-xs text-stone-500">On hand</p>
                </div>
              </div>
              <div className="lg:col-span-7">
                <input name="outOfStockLeadTime" defaultValue={variant.outOfStockLeadTime} placeholder="Ready in 5 to 7 working days" required className="w-full rounded-2xl border border-stone-300 px-3 py-2" />
                <p className="mt-1 text-xs text-stone-500">Lead time if out of stock</p>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <span className="text-xs text-stone-500">
                  Last stock update: {variant.stockUpdatedAt ? new Date(variant.stockUpdatedAt).toLocaleDateString() : 'Not recorded'}
                </span>
                <label className="flex items-center gap-2 text-sm text-stone-700">
                  <input defaultChecked={variant.inStock} name="inStock" type="checkbox" />
                  In stock
                </label>
                <label className="flex items-center gap-2 text-sm text-stone-700">
                  <input defaultChecked name="isActive" type="checkbox" />
                  Active
                </label>
                <button className="rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-900" type="submit">
                  Save variant
                </button>
              </div>
            </form>
          ))}
        </div>
      </section>
    </div>
  )
}
