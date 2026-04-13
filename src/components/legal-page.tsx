import type { ReactNode } from 'react'

type LegalPageProps = {
  title: string
  intro: string
  children: ReactNode
}

export function LegalPage({ title, intro, children }: LegalPageProps) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-stone-300 bg-white p-6 sm:p-8">
        <h1 className="text-4xl font-semibold tracking-tight text-stone-950">{title}</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-stone-600">{intro}</p>
        <div className="mt-8 space-y-8 text-sm leading-7 text-stone-700">{children}</div>
      </div>
    </main>
  )
}
