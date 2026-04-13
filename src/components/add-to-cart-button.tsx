'use client'

import { useState } from 'react'

import { addCartItem } from '@/lib/cart'
import type { Product } from '@/lib/products'

type AddToCartButtonProps = {
  product: Product
}

export function AddToCartButton({ product }: AddToCartButtonProps) {
  const [selectedVariantId, setSelectedVariantId] = useState(product.variants[0]?.id ?? '')
  const [quantity, setQuantity] = useState(1)
  const [buttonLabel, setButtonLabel] = useState('Add to cart')

  const selectedVariant =
    product.variants.find((variant) => variant.id === selectedVariantId) ?? product.variants[0]
  const stockOnHand = selectedVariant?.stockOnHand ?? 0
  const isInStock = Boolean(selectedVariant?.inStock && stockOnHand > 0)
  const exceedsAvailableStock = Boolean(isInStock && quantity > stockOnHand)

  function handleAddToCart() {
    if (!selectedVariant) {
      return
    }

    addCartItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      variantId: selectedVariant.id,
      variantLabel: selectedVariant.label,
      unitPriceCents: selectedVariant.priceCents,
      weightKg: selectedVariant.weightKg,
      quantity,
    })

    setButtonLabel('Added')
    window.setTimeout(() => setButtonLabel('Add to cart'), 1400)
  }

  return (
    <div className="space-y-3">
      <label className="block">
        <span className="mb-2 block text-sm font-medium text-stone-700">Choose size and finish</span>
        <select
          className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-stone-500"
          onChange={(event) => setSelectedVariantId(event.target.value)}
          value={selectedVariantId}
        >
          {product.variants.map((variant) => (
            <option key={variant.id} value={variant.id}>
              {variant.label}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-[0.7fr_1.3fr]">
        <label className="block">
          <span className="mb-2 block text-sm font-medium text-stone-700">Qty</span>
          <input
            className="w-full rounded-2xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition focus:border-stone-500"
            min={1}
            onChange={(event) => setQuantity(Math.max(1, Number(event.target.value) || 1))}
            type="number"
            value={quantity}
          />
        </label>

        <div className="rounded-2xl bg-white px-4 py-3">
          <p className="text-sm font-medium text-stone-700">Availability</p>
          {isInStock ? (
            <>
              <p className="mt-1 text-sm font-semibold text-emerald-700">{stockOnHand} available now</p>
              <p className="mt-1 text-xs text-stone-500">
                {exceedsAvailableStock
                  ? `Only ${stockOnHand} are ready now. Extra units need ${selectedVariant.outOfStockLeadTime}.`
                  : 'Ready from current stock.'}
              </p>
            </>
          ) : (
            <>
              <p className="mt-1 text-sm font-semibold text-amber-700">Built to order</p>
              <p className="mt-1 text-xs text-stone-500">{selectedVariant?.outOfStockLeadTime}</p>
            </>
          )}
        </div>
      </div>

      <button
        className="w-full rounded-2xl bg-stone-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-stone-700"
        onClick={handleAddToCart}
        type="button"
      >
        {buttonLabel}
      </button>
    </div>
  )
}
