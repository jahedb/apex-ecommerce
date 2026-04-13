'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

import { getCartCount, getCartTotal, readCart, type CartItem } from '@/lib/cart'
import { formatCurrency } from '@/lib/utils'

function readCartSnapshot() {
  const items = readCart()

  return {
    items,
    count: getCartCount(items),
    total: getCartTotal(items),
  }
}

export function CartDock() {
  const [{ count, total, items }, setCart] = useState<{
    items: CartItem[]
    count: number
    total: number
  }>({
    items: [],
    count: 0,
    total: 0,
  })

  useEffect(() => {
    function syncCart() {
      setCart(readCartSnapshot())
    }

    syncCart()
    window.addEventListener('storage', syncCart)
    window.addEventListener('cart:updated', syncCart)

    return () => {
      window.removeEventListener('storage', syncCart)
      window.removeEventListener('cart:updated', syncCart)
    }
  }, [])

  if (count === 0) {
    return null
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-stone-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-stone-900">
            {count} item{count === 1 ? '' : 's'} in cart
          </p>
          <p className="truncate text-sm text-stone-600">
            {items[0]?.name}
            {count > 1 ? ` and ${count - 1} more` : ''}
          </p>
        </div>

        <Link
          className="shrink-0 rounded-2xl bg-amber-500 px-4 py-3 text-sm font-semibold text-stone-950 transition hover:bg-amber-400"
          href="/checkout"
        >
          Checkout {formatCurrency(total)}
        </Link>
      </div>
    </div>
  )
}
