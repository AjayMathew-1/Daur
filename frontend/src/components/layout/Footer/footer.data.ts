import type { FooterConfig } from './footer.types'

export const footerData: FooterConfig = {
  brand: {
    heading: 'ABOUT DAUR',
    description:
      'DAUR is a contemporary fusion and resort-wear label — breezy co-ords, kaftans and dresses in fabrics that move, crafted with care. Easy luxury blending Indian craft with contemporary, travel-ready silhouettes.',
    tagline: 'Where Elegance Meets',
  },
  sections: [
    {
      title: 'Need Help?',
      links: [
        { label: 'About Us', href: '/pages/about-us' },
        { label: 'Contact us', href: '/pages/contact' },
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
        label: 'Contact 1',
        display: '+91 92077 97579',
        tel: '+919207797579',
      },
      {
        label: 'Contact 2',
        display: '+91 62825 88237',
        tel: '+916282588237',
      },
    ],
  },
  newsletter: {
    heading: 'Newsletter Signup',
    description:
      'Subscribe to our newsletter and get updates about our latest collections.',
    placeholder: 'Your email address',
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
  copyrightBrand: 'Daur Collection',
}
