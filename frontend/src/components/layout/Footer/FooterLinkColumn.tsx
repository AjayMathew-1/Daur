import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { FooterLinkSection } from './footer.types'

interface FooterLinkColumnProps {
  section: FooterLinkSection
}

export function FooterLinkColumn({ section }: FooterLinkColumnProps) {
  const [isOpenMobile, setIsOpenMobile] = useState(true)

  return (
    <div>
      {/* Mobile collapsible header (< md) */}
      <button
        type="button"
        onClick={() => setIsOpenMobile((prev) => !prev)}
        aria-expanded={isOpenMobile}
        className="flex w-full items-center justify-between py-1 text-left md:hidden cursor-pointer"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-900">
          {section.title}
        </span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
          className={`h-4 w-4 text-stone-600 transition-transform duration-200 ${
            isOpenMobile ? 'rotate-180' : 'rotate-0'
          }`}
        >
          <path
            fillRule="evenodd"
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {/* Desktop static header (md+) */}
      <h2 className="hidden text-xs font-semibold uppercase tracking-[0.2em] text-stone-900 md:block">
        {section.title}
      </h2>

      {/* Links list: collapsible on mobile, always visible on md+ */}
      <ul
        className={`mt-3 space-y-1 md:mt-4 md:block md:space-y-2.5 ${
          isOpenMobile ? 'block' : 'hidden'
        }`}
      >
        {section.links.map((link) => (
          <li key={link.href + link.label}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center text-sm text-stone-600 transition-colors duration-200 hover:text-stone-950 hover:underline underline-offset-4 md:min-h-0"
              >
                {link.label}
              </a>
            ) : (
              <Link
                to={link.href}
                className="inline-flex min-h-9 items-center text-sm text-stone-600 transition-colors duration-200 hover:text-stone-950 hover:underline underline-offset-4 md:min-h-0"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
