"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { ChevronDown, Menu, X } from "lucide-react"
import { useState, useRef, useEffect } from "react"

const nav = [
  { href: "/", label: "Home" },
  { href: "/services/lawn-mowing", label: "Lawn Mowing" },
  {
    label: "Gardening",
    href: "/services",
    children: [
      { href: "/services/hedge-trimming", label: "Hedge Trimming" },
      { href: "/services/pruning", label: "Pruning" },
    ],
  },
  {
    label: "Property",
    href: "/services",
    children: [
      { href: "/services/rubbish-removal", label: "Rubbish Removal" },
      { href: "/services/gutter-cleaning", label: "Gutter Cleaning" },
    ],
  },
  { href: "/customers", label: "Customers" },
  { href: "/invoices", label: "Invoices" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [openDropdown, setOpenDropdown] = useState<string | null>(null)
  const dropdownRefs = useRef<{ [key: string]: HTMLDivElement | null }>({})
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Check if a nav item is active
  const isActive = (item: any) => {
    if (item.href === "/") {
      return pathname === "/"
    }
    if (item.children) {
      return item.children.some((child: any) => pathname === child.href) || pathname === item.href
    }
    return pathname === item.href
  }

  // Handle dropdown hover with delay to prevent immediate closing
  const handleDropdownHover = (label: string) => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current)
    }
    setOpenDropdown(label)
  }

  const handleDropdownLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null)
    }, 200) // 200ms delay before closing
  }

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      Object.values(dropdownRefs.current).forEach((ref) => {
        if (ref && !ref.contains(event.target as Node)) {
          setOpenDropdown(null)
        }
      })
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  return (
    <header className="w-full border-b border-slate-200 bg-white shadow-sm sticky top-0 z-50">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2" aria-label="Home">
          <div className="h-8 w-8 rounded bg-green-600 flex items-center justify-center" aria-hidden>
            <span className="text-white font-bold text-xs">ABM</span>
          </div>
          <span className="font-bold text-slate-900 text-lg">Aim Best Mowing</span>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main" className="hidden items-center gap-6 md:flex">
          {nav.map((item) =>
            item.children ? (
              <div
                key={item.label}
                className="relative group"
                ref={(el) => {
                  dropdownRefs.current[item.label] = el
                }}
                onMouseEnter={() => handleDropdownHover(item.label)}
                onMouseLeave={handleDropdownLeave}
              >
                <button
                  className={cn(
                    "flex items-center gap-1 text-sm font-medium transition-colors duration-200 px-2 py-1 rounded-md",
                    isActive(item)
                      ? "text-green-700 bg-green-50"
                      : "text-slate-600 hover:text-green-700 hover:bg-green-50",
                  )}
                >
                  {item.label}
                  <ChevronDown
                    size={16}
                    className={cn(
                      "mt-0.5 transition-transform duration-200",
                      openDropdown === item.label ? "rotate-180" : "",
                    )}
                  />
                </button>

                {/* Dropdown */}
                <div
                  className={cn(
                    "absolute left-0 top-full mt-1 min-w-[200px] rounded-md border border-slate-200 bg-white shadow-lg transition-all duration-200",
                    openDropdown === item.label
                      ? "opacity-100 visible translate-y-0"
                      : "opacity-0 invisible -translate-y-1",
                  )}
                >
                  <ul className="flex flex-col py-2">
                    {item.children.map((sub) => (
                      <li key={sub.href}>
                        <Link
                          href={sub.href}
                          className={cn(
                            "block px-4 py-2 text-sm transition-colors duration-200",
                            pathname === sub.href
                              ? "bg-green-600 text-white"
                              : "text-slate-600 hover:bg-green-50 hover:text-green-700",
                          )}
                        >
                          {sub.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-sm font-medium transition-colors duration-200 px-2 py-1 rounded-md",
                  isActive(item)
                    ? "text-green-700 bg-green-50 font-semibold"
                    : "text-slate-600 hover:text-green-700 hover:bg-green-50",
                )}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        {/* Contact + CTA */}
        <div className="flex items-center gap-4">
          <a
            href="tel:0800467856"
            className="hidden text-sm font-medium text-slate-900 hover:text-green-700 transition-colors duration-200 md:inline"
            aria-label="Call us: 0800 467 856"
          >
             0800 467 856
          </a>
          <Link
            href="/contact"
            className="rounded-md bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 transition-colors duration-200 shadow-sm hover:shadow-md"
          >
            Request a Quote
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-md hover:bg-slate-100 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={cn(
          "block border-t border-slate-200 md:hidden transition-all duration-300 overflow-hidden",
          mobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <nav className="mx-auto max-w-6xl px-4 py-3" aria-label="Mobile navigation">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} className="pb-2 border-b border-slate-100 last:border-none">
                <button
                  className="flex items-center justify-between w-full py-3 text-sm font-medium text-slate-700 hover:text-green-700"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                >
                  {item.label}
                  <ChevronDown
                    size={16}
                    className={cn("transition-transform duration-200", openDropdown === item.label ? "rotate-180" : "")}
                  />
                </button>
                <div
                  className={cn(
                    "ml-3 mb-2 flex flex-col gap-1 overflow-hidden transition-all duration-300",
                    openDropdown === item.label ? "max-h-96" : "max-h-0",
                  )}
                >
                  {item.children.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className={cn(
                        "block rounded-md px-3 py-2 text-sm transition-colors duration-200",
                        pathname === sub.href
                          ? "bg-green-600 text-white"
                          : "text-slate-600 hover:bg-green-50 hover:text-green-700",
                      )}
                      onClick={() => {
                        setMobileMenuOpen(false)
                        setOpenDropdown(null)
                      }}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block border-b border-slate-100 py-3 text-sm font-medium transition-colors duration-200 last:border-none",
                  isActive(item) ? "text-green-700 font-semibold" : "text-slate-700 hover:text-green-700",
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ),
          )}

          {/* Mobile contact info */}
          <div className="pt-4 mt-2 border-t border-slate-200">
            <a
              href="tel:+0800467856"
              className="block py-2 text-sm font-medium text-slate-900 hover:text-green-700"
              aria-label="Call us: 0800 467 856"
              onClick={() => setMobileMenuOpen(false)}
            >
              0800 467 856
            </a>
            <Link
              href="/contact"
              className="mt-2 block rounded-md bg-green-600 px-3 py-2 text-sm font-semibold text-white hover:bg-green-700 transition-colors duration-200 text-center"
              onClick={() => setMobileMenuOpen(false)}
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  )
}
