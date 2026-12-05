export const siteConfig = {
  name: 'MCS Fasteners',
  legalName: 'MCS Fasteners India Ltd',
  tagline: 'Precision Fasteners Engineered Since 1993',
  foundedYear: 1993,
  foundedBy: 'R.S. Chaudhary',

  // TODO: replace all contact values below with real ones
  contact: {
    phone: '+91 00000 00000',
    email: 'info@mcsfasteners.com',
    whatsapp: '+910000000000', // digits only — used for wa.me links
  },

  plants: [
    {
      id: 'jhajjar',
      name: 'Jhajjar Plant',
      shortName: 'Jhajjar',
      address:
        'Plot No. 16, Sector 7B, Street No. 7, Model Economic Township, Badli, Jhajjar, Haryana 124103',
    },
    {
      id: 'manesar',
      name: 'Manesar Plant',
      shortName: 'Manesar',
      address: 'Plot No. 17, Sector 2A, IMT Manesar, Haryana 122005',
    },
  ],

  // TODO: add { label, href } objects when social links are ready
  socials: [],

  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Products', href: '/products' },
    { label: 'Industries', href: '/industries' },
    { label: 'Why Us', href: '/why-choose-us' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Quality', href: '/quality' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact', href: '/contact' },
  ],
};