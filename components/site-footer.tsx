import Link from "next/link"

export function SiteFooter() {
  return (
    <footer className="mt-16 w-full border-t border-slate-500/20 bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded bg-green-600" aria-hidden />
            <span className="font-semibold text-slate-900">Aim Best Mowing</span>
          </div>
          <p className="max-w-xs text-sm text-slate-500">
            Expert lawn care and garden maintenance for homes and businesses. Reliable, professional, and friendly
            service.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">Company</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services" className="text-slate-500 hover:opacity-80">
                Services
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="text-slate-500 hover:opacity-80">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service" className="text-slate-500 hover:opacity-80">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-slate-500 hover:opacity-80">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-900">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="tel:+64211121761" className="text-slate-500 hover:opacity-80">
                +64 21 112 1761
              </a>
            </li>
            <li>
              <a href="mailto:info@aimbestmowing.com" className="text-slate-500 hover:opacity-80">
                info@aimbestmowing.com

              </a>
            </li>
            <li className="text-slate-500">Mon–Fri: 8am–6pm</li>
            <li className="text-slate-500">Sat:   8am–3pm</li>
            <li className="text-slate-500">Sun:   8am–1pm</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-500/20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <p className="text-xs text-slate-500">
            &copy; {new Date().getFullYear()} AimBestMowing. All rights reserved.
          </p>
          <div className="flex gap-3">
            <a href="https://www.facebook.com/aimbestmowing" className="text-xs text-slate-500 hover:opacity-80">
              Facebook
            </a>
            <a href="https://www.instagram.com/aimbestmowing" className="text-xs text-slate-500 hover:opacity-80">
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/aimbestmowing" className="text-xs text-slate-500 hover:opacity-80">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
