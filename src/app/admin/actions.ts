'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

import {
  clearAdminSession,
  createAdminSession,
  isAdminConfigured,
  requireAdminAuth,
  validateAdminCredentials,
} from '@/lib/admin-auth'
import { orderStatusSchema, productFormSchema, variantFormSchema } from '@/lib/admin-schemas'
import { createServiceRoleSupabaseClient } from '@/lib/supabase'

function formValue(formData: FormData, key: string) {
  return String(formData.get(key) ?? '')
}

function checkboxValue(formData: FormData, key: string) {
  return formData.get(key) === 'on'
}

function getAdminClient() {
  const supabase = createServiceRoleSupabaseClient()

  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is required for admin actions.')
  }

  return supabase
}

export async function loginAdminAction(formData: FormData) {
  if (!isAdminConfigured()) {
    redirect('/admin/login?error=config')
  }

  const email = formValue(formData, 'email')
  const password = formValue(formData, 'password')

  if (!validateAdminCredentials(email, password)) {
    redirect('/admin/login?error=credentials')
  }

  await createAdminSession()
  redirect('/admin')
}

export async function logoutAdminAction() {
  await clearAdminSession()
  redirect('/admin/login')
}

export async function createProductAction(formData: FormData) {
  await requireAdminAuth()

  const parsed = productFormSchema.safeParse({
    name: formValue(formData, 'name'),
    slug: formValue(formData, 'slug'),
    category: formValue(formData, 'category'),
    shortDescription: formValue(formData, 'shortDescription'),
    description: formValue(formData, 'description'),
    leadTime: formValue(formData, 'leadTime'),
    imageUrl: formValue(formData, 'imageUrl'),
    sortOrder: formValue(formData, 'sortOrder'),
    isActive: checkboxValue(formData, 'isActive'),
  })

  if (!parsed.success) {
    redirect('/admin/products?error=product')
  }

  const supabase = getAdminClient()

  const { data, error } = await supabase
    .from('products')
    .insert({
      name: parsed.data.name,
      slug: parsed.data.slug,
      category: parsed.data.category,
      short_description: parsed.data.shortDescription,
      description: parsed.data.description,
      lead_time: parsed.data.leadTime,
      image_url: parsed.data.imageUrl || null,
      sort_order: parsed.data.sortOrder,
      is_active: parsed.data.isActive,
    })
    .select('id')
    .single()

  if (error || !data) {
    redirect('/admin/products?error=save')
  }

  revalidatePath('/')
  revalidatePath('/admin/products')
  redirect(`/admin/products/${data.id}?created=1`)
}

export async function updateProductAction(productId: string, formData: FormData) {
  await requireAdminAuth()

  const parsed = productFormSchema.safeParse({
    name: formValue(formData, 'name'),
    slug: formValue(formData, 'slug'),
    category: formValue(formData, 'category'),
    shortDescription: formValue(formData, 'shortDescription'),
    description: formValue(formData, 'description'),
    leadTime: formValue(formData, 'leadTime'),
    imageUrl: formValue(formData, 'imageUrl'),
    sortOrder: formValue(formData, 'sortOrder'),
    isActive: checkboxValue(formData, 'isActive'),
  })

  if (!parsed.success) {
    redirect(`/admin/products/${productId}?error=product`)
  }

  const supabase = getAdminClient()
  const { error } = await supabase
    .from('products')
    .update({
      name: parsed.data.name,
      slug: parsed.data.slug,
      category: parsed.data.category,
      short_description: parsed.data.shortDescription,
      description: parsed.data.description,
      lead_time: parsed.data.leadTime,
      image_url: parsed.data.imageUrl || null,
      sort_order: parsed.data.sortOrder,
      is_active: parsed.data.isActive,
    })
    .eq('id', productId)

  if (error) {
    redirect(`/admin/products/${productId}?error=save`)
  }

  revalidatePath('/')
  revalidatePath('/admin/products')
  revalidatePath(`/admin/products/${productId}`)
  redirect(`/admin/products/${productId}?saved=1`)
}

export async function createVariantAction(productId: string, formData: FormData) {
  await requireAdminAuth()

  const parsed = variantFormSchema.safeParse({
    sku: formValue(formData, 'sku'),
    optionLabel: formValue(formData, 'optionLabel'),
    length: formValue(formData, 'length'),
    finish: formValue(formData, 'finish'),
    priceCents: formValue(formData, 'priceCents'),
    weightKg: formValue(formData, 'weightKg'),
    stockOnHand: formValue(formData, 'stockOnHand'),
    outOfStockLeadTime: formValue(formData, 'outOfStockLeadTime'),
    inStock: checkboxValue(formData, 'inStock'),
    isActive: checkboxValue(formData, 'isActive'),
  })

  if (!parsed.success) {
    redirect(`/admin/products/${productId}?error=variant`)
  }

  const supabase = getAdminClient()
  const { error } = await supabase.from('product_variants').insert({
    product_id: productId,
    sku: parsed.data.sku,
    option_label: parsed.data.optionLabel,
    length: parsed.data.length || null,
    finish: parsed.data.finish || null,
    price_cents: parsed.data.priceCents,
    weight_kg: parsed.data.weightKg,
    stock_on_hand: parsed.data.stockOnHand,
    out_of_stock_lead_time: parsed.data.outOfStockLeadTime,
    stock_updated_at: new Date().toISOString(),
    in_stock: parsed.data.inStock && parsed.data.stockOnHand > 0,
    is_active: parsed.data.isActive,
  })

  if (error) {
    redirect(`/admin/products/${productId}?error=save-variant`)
  }

  revalidatePath('/')
  revalidatePath('/admin/products')
  revalidatePath(`/admin/products/${productId}`)
  redirect(`/admin/products/${productId}?variant=1`)
}

export async function updateVariantAction(variantId: string, productId: string, formData: FormData) {
  await requireAdminAuth()

  const parsed = variantFormSchema.safeParse({
    sku: formValue(formData, 'sku'),
    optionLabel: formValue(formData, 'optionLabel'),
    length: formValue(formData, 'length'),
    finish: formValue(formData, 'finish'),
    priceCents: formValue(formData, 'priceCents'),
    weightKg: formValue(formData, 'weightKg'),
    stockOnHand: formValue(formData, 'stockOnHand'),
    outOfStockLeadTime: formValue(formData, 'outOfStockLeadTime'),
    inStock: checkboxValue(formData, 'inStock'),
    isActive: checkboxValue(formData, 'isActive'),
  })

  if (!parsed.success) {
    redirect(`/admin/products/${productId}?error=variant`)
  }

  const supabase = getAdminClient()
  const { error } = await supabase
    .from('product_variants')
    .update({
      sku: parsed.data.sku,
      option_label: parsed.data.optionLabel,
      length: parsed.data.length || null,
      finish: parsed.data.finish || null,
      price_cents: parsed.data.priceCents,
      weight_kg: parsed.data.weightKg,
      stock_on_hand: parsed.data.stockOnHand,
      out_of_stock_lead_time: parsed.data.outOfStockLeadTime,
      stock_updated_at: new Date().toISOString(),
      in_stock: parsed.data.inStock && parsed.data.stockOnHand > 0,
      is_active: parsed.data.isActive,
    })
    .eq('id', variantId)

  if (error) {
    redirect(`/admin/products/${productId}?error=save-variant`)
  }

  revalidatePath('/')
  revalidatePath('/admin/products')
  revalidatePath('/admin/stock')
  revalidatePath(`/admin/products/${productId}`)
  redirect(`/admin/products/${productId}?variant-saved=1`)
}

export async function updateVariantStockAction(variantId: string, formData: FormData) {
  await requireAdminAuth()

  const stockOnHand = Number(formValue(formData, 'stockOnHand'))
  const outOfStockLeadTime = formValue(formData, 'outOfStockLeadTime')
  const productId = formValue(formData, 'productId')

  if (!Number.isFinite(stockOnHand) || stockOnHand < 0 || outOfStockLeadTime.length < 4) {
    redirect('/admin/stock?error=stock')
  }

  const supabase = getAdminClient()
  const { error } = await supabase
    .from('product_variants')
    .update({
      stock_on_hand: stockOnHand,
      out_of_stock_lead_time: outOfStockLeadTime,
      stock_updated_at: new Date().toISOString(),
      in_stock: stockOnHand > 0,
    })
    .eq('id', variantId)

  if (error) {
    redirect('/admin/stock?error=stock')
  }

  revalidatePath('/')
  revalidatePath('/admin')
  revalidatePath('/admin/products')
  revalidatePath('/admin/stock')

  if (productId) {
    revalidatePath(`/admin/products/${productId}`)
  }

  redirect('/admin/stock?saved=1')
}

export async function updateOrderStatusAction(orderId: string, formData: FormData) {
  await requireAdminAuth()

  const parsed = orderStatusSchema.safeParse(formValue(formData, 'status'))

  if (!parsed.success) {
    redirect(`/admin/orders/${orderId}?error=status`)
  }

  const supabase = getAdminClient()
  const { error } = await supabase.from('orders').update({ status: parsed.data }).eq('id', orderId)

  if (error) {
    redirect(`/admin/orders/${orderId}?error=save`)
  }

  revalidatePath('/admin/orders')
  revalidatePath(`/admin/orders/${orderId}`)
  redirect(`/admin/orders/${orderId}?saved=1`)
}
