import { Metadata } from "next"
import Script from "next/script"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { ContactForm } from "@/components/contact-form"

export const metadata: Metadata = {
  title: "Contact | Aim Best Mowing",
  description:
    "Get a fast, friendly quote. Call, email, or send a message. View our service coverage areas across New Zealand.",
}

const areas = ["Invercargill", "Winton", "Gore", "Bluff", "Riverton", "Edendale", "Wyndham", "Mataura", "Wallacetown", "Otatara"]

export default function ContactPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-balance text-3xl font-semibold text-slate-900 md:text-4xl">Contact Us</h1>
        <p className="mt-2 max-w-2xl text-pretty text-slate-500">
          Send an enquiry for a fast quote, or call us directly. We're here to help.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm />
            <div className="mt-8 rounded-lg border border-slate-200 bg-white p-4 sm:p-6 shadow-sm">
              <div className="mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600 flex-shrink-0">
                  <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-semibold text-slate-900">Our Location</h2>
                  <p className="text-xs sm:text-sm text-slate-600">Find us in Invercargill, Southland, New Zealand</p>
                </div>
              </div>
              <div className="relative w-full overflow-hidden rounded-lg" style={{ paddingTop: '56.25%' }}>
                <iframe
                  className="absolute inset-0 h-full w-full border-0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3489.297784281901!2d154.505945915278!3d-46.4827578789755!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6d300403057ffa57%3A0x7255f9895894584c!2sInvercargill%2C%20Southland%2C%20New%20Zealand!5e0!3m2!1sen!2sus!4v1685948038579!5m2!1sen!2sus"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Our Location on Google Maps"
                ></iframe>
              </div>
            </div>
          </div>
          
          <aside className="space-y-4">
            <div className="rounded border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold text-slate-900">Quick Contact</h2>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <a href="tel:0800467856" className="text-slate-700 hover:text-green-600 transition-colors">
                    Phone: 0800 467 856
                  </a>
                </li>
                <li className="flex items-start">
                  <a href="mailto:info@aimbestmowing.com" className="text-slate-700 hover:text-green-600 transition-colors">
                    Email: info@aimbestmowing.com
                  </a>
                </li>
                <li className="flex items-start">
                  <span className="text-slate-700">Hours: Mon–Sat, 8am–6pm</span>
                </li>
              </ul>
            </div>

            <div className="rounded border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-xl font-semibold text-slate-900">Service Areas</h2>
              <ul className="grid grid-cols-2 gap-2 text-slate-700">
                {areas.map((area) => (
                  <li key={area}>{area}</li>
                ))}
              </ul>
            </div>

             <div className="rounded border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 flex-shrink-0">
                  <svg className="h-5 w-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">Connect With Us</h2>
                  <p className="text-xs text-slate-600">Follow us on Facebook</p>
                </div>
              </div>
              <div className="flex justify-center">
                <div 
                  className="fb-page" 
                  data-href="https://www.facebook.com/aimbestmowing"
                  data-tabs="timeline"
                  data-width="340"
                  data-height="400"
                  data-small-header="true"
                  data-adapt-container-width="true"
                  data-hide-cover="false"
                  data-show-facepile="true"
                  style={{ 
                    minWidth: '280px',
                    maxWidth: '100%',
                    overflow: 'hidden'
                  }}
                ></div>
              </div>
            </div>
          </aside>
        </div>
      </section>
      
      <div id="fb-root"></div>
      <Script 
        async 
        defer 
        crossOrigin="anonymous" 
        src="https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v18.0"
        strategy="lazyOnload"
      />
      
      <SiteFooter />
    </main>
  )
}
