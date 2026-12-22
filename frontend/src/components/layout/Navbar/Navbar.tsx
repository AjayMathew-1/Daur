import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logoImg from '../../../../assets/logo.png'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Collection', href: '/#collections' },
  { label: 'Owner', href: '/#founder' },
  { label: 'About Us', href: '/pages/about-us' },
  { label: 'Contact', href: '/pages/contact' },
]

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { pathname, hash } = useLocation()

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname, hash])

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Top Announcement Ribbon */}
      <div className="bg-[#7C1D26] px-4 py-2 text-center text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FFF7ED] sm:text-[11px]">
        &#127876; Christmas Special Offer &mdash; Buy 2 @ &#8377;299 &bull; Order Now on WhatsApp
      </div>

      {/* Main Navigation Bar */}
      <div className="border-b border-[#E8D7C3]/80 bg-[#FCF7F0]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Brand Logo + Wordmark */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="h-11 w-11 overflow-hidden rounded-full border border-[#D8B98A]/70 bg-[#F9ECDE] p-0.5 shadow-xs sm:h-12 sm:w-12">
              <img
                src={logoImg}
                alt="DAUR — Where Elegance Meets"
                className="h-full w-full rounded-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-semibold uppercase tracking-[0.28em] text-[#2B1B12] sm:text-xl">
                DAUR
              </span>
              <span className="hidden text-[9px] font-medium uppercase tracking-[0.22em] text-[#A67C46] sm:block">
                Where Elegance Meets
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) =>
              item.href.startsWith('/#') ? (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#5C4435] transition-colors hover:text-[#2B1B12]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-xs font-medium uppercase tracking-[0.18em] text-[#5C4435] transition-colors hover:text-[#2B1B12]"
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          {/* Desktop Instagram CTA */}
          <div className="hidden items-center gap-4 md:flex">
            <a
              href="https://www.instagram.com/daur_collection/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-[#C89D5C]/70 bg-[#F9ECDE]/70 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2B1B12] transition-all hover:border-[#2B1B12] hover:bg-[#2B1B12] hover:text-[#F9ECDE]"
            >
              <span>@daur_collection</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E2CEB6] text-[#2B1B12] transition-colors hover:bg-[#F9ECDE] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                className="h-5 w-5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-[#E8D7C3] bg-[#FCF7F0] px-5 py-4 md:hidden"
          >
            <ul className="flex flex-col divide-y divide-[#EFE1D1]">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  {item.href.startsWith('/#') ? (
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.18em] text-[#3D291E] hover:text-[#A67C46]"
                    >
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      to={item.href}
                      className="flex min-h-11 items-center text-xs font-medium uppercase tracking-[0.18em] text-[#3D291E] hover:text-[#A67C46]"
                    >
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-2">
              <a
                href="https://www.instagram.com/daur_collection/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center bg-[#2B1B12] px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F9ECDE]"
              >
                Follow @daur_collection
              </a>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
