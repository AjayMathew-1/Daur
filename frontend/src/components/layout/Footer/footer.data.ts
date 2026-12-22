import type { FooterConfig } from './footer.types'

export const footerData: FooterConfig = {
  brand: {
    heading: 'ABOUT DAUR',
    description:
      'DAUR Collection is a contemporary fusion and resort-wear label — breezy co-ords, kaftans, and dresses in fabrics that move, crafted with care. Easy luxury blending Indian craft with contemporary, travel-ready silhouettes.',
    tagline: 'Where Elegance Meets',
  },
  sections: [
    {
      title: 'Need Help?',
      links: [
        { label: 'About Us', href: '/pages/about-us' },
        { label: 'Contact Us', href: '/pages/contact' },
        { label: 'Size Chart', href: '/pages/sizing-chart' },
        { label: 'Shipping & Return Policy', href: '/pages/shipping-and-returns' },
        { label: 'Terms & Conditions', href: '/pages/terms-and-conditions' },
        { label: 'Privacy Policy', href: '/pages/privacy-policy' },
      ],
    },
  ],
  contact: {
    heading: 'Connect With Us',
    instagram: {
      handle: '@daur_collection',
      href: 'https://www.instagram.com/daur_collection/',
    },
    whatsapp: {
      display: '+91 62825 88237',
      href: 'https://wa.me/916282588237',
    },
    phones: [
      {
        label: 'Phone',
        display: '+91 62825 88237',
        tel: '+916282588237',
      },
    ],
  },
  newsletter: {
    heading: 'Newsletter',
    description:
      'Subscribe to our newsletter to receive updates on our latest collections and festive offers.',
    placeholder: 'Enter your email address',
    buttonText: 'Subscribe',
  },
  socials: [
    {
      name: 'Instagram (@daur_collection)',
      href: 'https://www.instagram.com/daur_collection/',
    },
    {
      name: 'WhatsApp',
      href: 'https://wa.me/916282588237',
    },
  ],
  copyrightBrand: 'DAUR Collection',
}
