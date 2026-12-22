import type { FooterContactInfo } from './footer.types'

interface FooterContactProps {
  contact: FooterContactInfo
}

export function FooterContact({ contact }: FooterContactProps) {
  return (
    <div className="space-y-3.5 sm:space-y-4">
      <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2B1B12]">
        {contact.heading}
      </h2>

      <ul className="space-y-2.5 text-sm text-[#5E4738]">
        {/* Instagram */}
        <li>
          <a
            href={contact.instagram.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-[#2B1B12] md:min-h-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#8E6535] transition-colors group-hover:text-[#2B1B12]"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            <span className="group-hover:underline underline-offset-4">
              {contact.instagram.handle}
            </span>
          </a>
        </li>

        {/* WhatsApp */}
        <li>
          <a
            href={contact.whatsapp.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp at ${contact.whatsapp.display}`}
            className="group inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-[#2B1B12] md:min-h-0"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[#25D366] transition-transform group-hover:scale-110"
            >
              <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.15 1.6 5.95L0 24l6.33-1.66a11.87 11.87 0 0 0 5.73 1.46h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.42ZM12.07 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.75.98 1-3.66-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.45-4.44 9.89-9.9 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
            </svg>
            <span className="whitespace-nowrap group-hover:underline underline-offset-4">
              WhatsApp: {contact.whatsapp.display}
            </span>
          </a>
        </li>

        {/* Phone Numbers */}
        {contact.phones.map((phone) => (
          <li key={phone.tel}>
            <a
              href={`tel:${phone.tel}`}
              className="group inline-flex min-h-9 items-center gap-2.5 transition-colors hover:text-[#2B1B12] md:min-h-0"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-[#8E6535] transition-colors group-hover:text-[#2B1B12]"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span className="whitespace-nowrap group-hover:underline underline-offset-4">
                {phone.display}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
