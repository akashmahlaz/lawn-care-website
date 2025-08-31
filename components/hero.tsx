import Link from "next/link"
import Image from "next/image"

export function Hero() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:py-20">
        <div className="space-y-5">
          <h1 className="text-balance text-3xl font-semibold text-slate-900 md:text-5xl">
            Expert Lawn Care and  <span className="text-green-600">Garden</span> Maintenance
          </h1>
          <p className="text-pretty text-slate-500 md:text-lg">
            From lawn mowing and hedge trimming to full garden clean-ups and landscaping—reliable, professional service
            with a satisfaction guarantee.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link
              href="/contact"
              className="rounded bg-green-600 px-5 py-3 text-center text-sm font-semibold text-white hover:opacity-90"
            >
              Request a Quote
            </Link>
            <a
              href="tel:+64211121761"
              className="rounded border border-slate-500/30 px-5 py-3 text-center text-sm font-semibold text-slate-900 hover:opacity-80"
            >
              Call Us: +64 21 112 1761
            </a>
          </div>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm text-slate-500 md:max-w-md">
            <li>• Lawn mowing</li>
            <li>• Garden maintenance</li>
            <li>• Hedge trimming</li>
            <li>• Gutter cleaning</li>
            <li>• Landscaping</li>
            <li>• Rubbish Removal</li>
          </ul>
        </div>
        <div className="relative">       
          <Image
            src="/lush-lawn-with-tidy-hedges.png"
            alt="A freshly mowed lawn with neatly trimmed hedges"
            width={1600}
            height={1000}
            priority
            className="w-full rounded border border-slate-500/20 object-cover"
          />
        </div>
      </div>
    </section>
  )
}
