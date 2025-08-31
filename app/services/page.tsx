import type { Metadata } from "next"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import Link from "next/link"
import Image from "next/image"
import { services } from "@/lib/services"

export const metadata: Metadata = {
  title: "Services | GreenEdge Lawn Care",
  description:
    "Lawn mowing, garden maintenance, hedge trimming, landscaping, gutter cleaning, and commercial solutions with benefits outlined for each service.",
}

export default function ServicesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-balance text-3xl font-semibold text-slate-900 md:text-4xl">Services</h1>
        <p className="mt-2 max-w-2xl text-pretty text-slate-500">
          Flexible options for homes and businesses, from once-off tidy-ups to ongoing maintenance.
        </p>

        <div className="mt-8 space-y-10">
          {services.map((s) => (
            <article key={s.title} className="rounded border border-slate-500/20 bg-white p-4">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <Image
                  src={s.heroImage || "/placeholder.svg?height=320&width=640&query=service"}
                  alt={s.title}
                  width={1200}
                  height={675}
                  className="w-full rounded border border-slate-500/10 object-cover"
                />
                <div>
                  <h2 className="text-xl font-semibold text-slate-900">{s.title}</h2>
                  <p className="mt-2 text-sm text-slate-500">{s.description}</p>
                  <p className="mt-3 text-sm font-medium text-amber-500">{s.benefit}</p>
                  <div className="mt-4">
                    <Link href={`/services/${s.slug}`} className="text-sm font-medium text-green-600 hover:opacity-90">
                      View details →
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  )
}
