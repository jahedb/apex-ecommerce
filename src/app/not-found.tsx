import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-semibold text-stone-950">Page not found</h1>
      <p className="mt-4 text-base leading-7 text-stone-600">
        That page is missing or the record has not been created yet.
      </p>
      <Link className="mt-6 rounded-2xl bg-stone-950 px-5 py-3 text-sm font-semibold text-white" href="/">
        Back to storefront
      </Link>
    </main>
  )
}
