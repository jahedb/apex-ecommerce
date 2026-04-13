import { createHash, timingSafeEqual } from 'node:crypto'

import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const ADMIN_SESSION_COOKIE = 'apex_admin_session'

function sha256(value: string) {
  return createHash('sha256').update(value).digest('hex')
}

function getAdminEmail() {
  return process.env.ADMIN_EMAIL ?? ''
}

function getAdminPassword() {
  return process.env.ADMIN_PASSWORD ?? ''
}

function getExpectedSessionValue() {
  const email = getAdminEmail()
  const password = getAdminPassword()

  if (!email || !password) {
    return ''
  }

  return sha256(`${email}:${password}`)
}

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left)
  const rightBuffer = Buffer.from(right)

  if (leftBuffer.length !== rightBuffer.length) {
    return false
  }

  return timingSafeEqual(leftBuffer, rightBuffer)
}

export function isAdminConfigured() {
  return Boolean(getAdminEmail() && getAdminPassword())
}

export function getAdminCookieName() {
  return ADMIN_SESSION_COOKIE
}

export async function isAdminAuthenticated() {
  if (!isAdminConfigured()) {
    return false
  }

  const cookieStore = await cookies()
  const session = cookieStore.get(ADMIN_SESSION_COOKIE)?.value ?? ''
  const expected = getExpectedSessionValue()

  return session ? safeEqual(session, expected) : false
}

export async function requireAdminAuth() {
  const authenticated = await isAdminAuthenticated()

  if (!authenticated) {
    redirect('/admin/login')
  }
}

export async function createAdminSession() {
  const cookieStore = await cookies()
  cookieStore.set(ADMIN_SESSION_COOKIE, getExpectedSessionValue(), {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 8,
  })
}

export async function clearAdminSession() {
  const cookieStore = await cookies()
  cookieStore.delete(ADMIN_SESSION_COOKIE)
}

export function validateAdminCredentials(email: string, password: string) {
  const expectedEmail = getAdminEmail()
  const expectedPassword = getAdminPassword()

  if (!expectedEmail || !expectedPassword) {
    return false
  }

  return safeEqual(email, expectedEmail) && safeEqual(password, expectedPassword)
}
