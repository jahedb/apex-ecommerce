'use client'

import { z } from 'zod'

const CART_STORAGE_KEY = 'apex-cart'

export const cartItemSchema = z.object({
  productId: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  variantId: z.string().min(1),
  variantLabel: z.string().min(1),
  unitPriceCents: z.number().int().nonnegative(),
  weightKg: z.number().nonnegative().optional(),
  quantity: z.number().int().positive(),
})

export const cartSchema = z.array(cartItemSchema)

export type CartItem = z.infer<typeof cartItemSchema>

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

export function readCart(): CartItem[] {
  if (!canUseStorage()) {
    return []
  }

  const rawValue = window.localStorage.getItem(CART_STORAGE_KEY)

  if (!rawValue) {
    return []
  }

  try {
    const parsed = cartSchema.safeParse(JSON.parse(rawValue))
    return parsed.success ? parsed.data : []
  } catch {
    return []
  }
}

export function writeCart(items: CartItem[]) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartSchema.parse(items)))
  window.dispatchEvent(new CustomEvent('cart:updated'))
}

export function clearCart() {
  writeCart([])
}

export function addCartItem(item: CartItem) {
  const cart = readCart()
  const existingIndex = cart.findIndex(
    (entry) =>
      entry.productId === item.productId && entry.variantId === item.variantId
  )

  if (existingIndex >= 0) {
    const existingItem = cart[existingIndex]
    cart[existingIndex] = {
      ...existingItem,
      quantity: existingItem.quantity + item.quantity,
    }
  } else {
    cart.push(item)
  }

  writeCart(cart)
}

export function getCartCount(items: CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0)
}

export function getCartTotal(items: CartItem[]) {
  return items.reduce((total, item) => total + item.unitPriceCents * item.quantity, 0)
}
