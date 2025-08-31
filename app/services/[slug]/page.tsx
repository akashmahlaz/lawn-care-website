import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { CheckCircle2, Shield, Leaf, Clock } from "lucide-react"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { getServiceBySlug, services } from "@/lib/services"

type Params = { slug: string }

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug)
  if (!service) return { title: "Service not found | GreenEdge Lawn Care" }
  return {
    title: `${service.title} | GreenEdge Lawn Care`,
    description: service.description,
    openGraph: {
      title: `${service.title} | GreenEdge Lawn Care`,
      description: service.description,
      images: service.heroImage ? [{ url: service.heroImage }] : undefined,
      type: "website",
    },
  }
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug)
  if (!service) return notFound()

  const processSteps = [
    { title: "On-site assessment", desc: "We inspect your property and discuss goals.", icon: Leaf },
    { title: "Clear, fast quote", desc: "Transparent pricing with no surprises.", icon: Shield },
    { title: "Scheduled service", desc: "We arrive on time and get to work.", icon: Clock },
    { title: "Final tidy-up", desc: "We blow down and leave your space spotless.", icon: CheckCircle2 },
  ]
  const related = services.filter((s) => s.slug !== service.slug).slice(0, 3)

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-8">
        <nav aria-label="Breadcrumb" className="text-sm">
          <ol className="flex items-center gap-2 text-slate-500">
            <li>
              <Link href="/services" className="hover:text-slate-900">
                Services
              </Link>
            </li>
            <li aria-hidden className="text-slate-400">
              /
            </li>
            <li className="text-slate-900">{service.title}</li>
          </ol>
        </nav>

        <header className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Image
            src={service.heroImage || "/placeholder.svg?height=360&width=720&query=service-hero-wide"}
            alt={service.title}
            width={1400}
            height={788}
            priority
            className="w-full rounded border border-slate-500/10 object-cover"
          />
          <div>
            <h1 className="text-balance text-3xl font-semibold text-slate-900 md:text-4xl">{service.title}</h1>
            <p className="mt-3 text-pretty text-slate-500">{service.longDescription || service.description}</p>
            <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(service.features || []).map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 text-green-600" aria-hidden />
                  <span className="text-sm text-slate-600">{f}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-medium text-amber-500">{service.benefit}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
              >
                Get a free quote
              </Link>
              <a
                href="tel:+64211121761"
                className="rounded border border-slate-500/20 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
              >
                Call +64 21 112 1761
              </a>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4" aria-label="Trust badges">
              {[
                { icon: Shield, label: "Fully insured" },
                { icon: CheckCircle2, label: "Quality guaranteed" },
                { icon: Clock, label: "On-time and reliable" },
                { icon: Leaf, label: "Green waste removed" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <Icon className="h-5 w-5 text-green-600" aria-hidden />
                  <span className="text-xs font-medium text-slate-600">{label}</span>
                </div>
              ))}
            </div>
          </div>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="relative h-44 overflow-hidden rounded border border-slate-500/10">
            <Image
              src={service.cardImage || "/placeholder.svg?height=176&width=320&query=service-card"}
              alt={`${service.title} example`}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded border border-slate-500/10">
            <Image
              src={service.heroImage || "/placeholder.svg?height=176&width=320&query=service-hero"}
              alt={`${service.title} work in progress`}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
          <div className="relative h-44 overflow-hidden rounded border border-slate-500/10">
            <Image
              src={service.cardImage || "/placeholder.svg?height=176&width=320&query=after-cleanup"}
              alt={`${service.title} finished`}
              fill
              sizes="(max-width: 640px) 100vw, 33vw"
              className="object-cover"
            />
          </div>
        </div>

        <section className="mt-10">
          <h2 className="text-lg font-semibold text-slate-900">How it works</h2>
          <ol className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
            {processSteps.map((step) => (
              <li key={step.title} className="rounded border border-slate-500/20 bg-white p-4">
                <step.icon className="h-5 w-5 text-green-600" aria-hidden />
                <p className="mt-2 text-sm font-medium text-slate-900">{step.title}</p>
                <p className="mt-1 text-sm text-slate-600">{step.desc}</p>
              </li>
            ))}
          </ol>
        </section>

        {service.faqs && service.faqs.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-slate-900">FAQs</h2>
            <dl className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
              {service.faqs.map((faq) => (
                <div key={faq.q} className="rounded border border-slate-500/20 bg-white p-4">
                  <dt className="text-sm font-medium text-slate-900">{faq.q}</dt>
                  <dd className="mt-1 text-sm text-slate-600">{faq.a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        <aside className="mt-10 rounded border border-slate-500/20 bg-white p-6">
          <h2 className="text-lg font-semibold text-slate-900">Ready for {service.title}?</h2>
          <p className="mt-1 text-sm text-slate-600">
            Get a fast, no-obligation quote today. We&apos;ll assess your needs and provide transparent pricing.
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded bg-green-600 px-4 py-2 text-sm font-medium text-white hover:opacity-90"
            >
              Get a free quote
            </Link>
            <a
              href="mailto:hello@example.com"
              className="rounded border border-slate-500/20 px-4 py-2 text-sm font-medium text-slate-900 hover:bg-slate-50"
            >
              Email us
            </a>
          </div>
        </aside>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="text-lg font-semibold text-slate-900">Related services</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {related.map((r) => (
                <article key={r.slug} className="rounded border border-slate-500/20 bg-white p-4">
                  <div className="relative mb-3 h-32 w-full overflow-hidden rounded border border-slate-500/10">
                    <Image
                      src={r.cardImage || "/placeholder.svg?height=128&width=256&query=related-service"}
                      alt={r.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                  <h3 className="text-sm font-semibold text-slate-900">{r.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">{r.description}</p>
                  <div className="mt-2">
                    <Link href={`/services/${r.slug}`} className="text-sm font-medium text-green-600 hover:opacity-90">
                      Learn more →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              name: service.title,
              description: service.description,
              areaServed: "Local",
              provider: { "@type": "LocalBusiness", name: "GreenEdge Lawn Care" },
            }),
          }}
        />
      </section>
      <SiteFooter />
    </main>
  )
}
