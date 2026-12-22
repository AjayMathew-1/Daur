export interface FooterLink {
  label: string
  href: string
  external?: boolean
}

export interface FooterLinkSection {
  title: string
  links: FooterLink[]
}

export interface FooterBrandInfo {
  heading: string
  description: string
  tagline?: string
}

export interface FooterContactPhone {
  label: string
  display: string
  tel: string
}

export interface FooterContactInfo {
  heading: string
  instagram: {
    handle: string
    href: string
  }
  whatsapp: {
    display: string
    href: string
  }
  phones: FooterContactPhone[]
}

export interface FooterNewsletterConfig {
  heading: string
  description: string
  placeholder: string
  buttonText: string
}

export interface SocialLink {
  name: string
  href: string
}

export interface FooterConfig {
  brand: FooterBrandInfo
  sections: FooterLinkSection[]
  contact: FooterContactInfo
  newsletter: FooterNewsletterConfig
  socials: SocialLink[]
  copyrightBrand: string
}
