import type {FaqItem, NavItem, PageSeoMetadata} from '@/src/types/content';

export const SITE_CONFIG = {
  companyName: 'AratReserve Reservation Services',
  shortName: 'AratReserve',
  domain: 'aratreserve.com',
  siteUrl: 'https://aratreserve.com',
  country: 'Philippines',
  corporateEmail: 'support@aratreserve.com',
  lockacourtSupportEmail: 'support@lockacourt.com',
  ogImageUrl: 'https://aratreserve.com/og-image.png',
} as const;

export const LOCKACOURT_URLS = {
  home: 'https://lockacourt.com',
  book: 'https://lockacourt.com/book',
  directory: 'https://lockacourt.com/directory',
  findBooking: 'https://lockacourt.com/find-booking',
  partners: 'https://lockacourt.com/partners',
} as const;

export const HEADER_NAV_ITEMS: NavItem[] = [
  {label: 'About', to: '/#about', hashId: 'about'},
  {label: 'Products', to: '/#products', hashId: 'products'},
  {label: 'Contact', to: '/#contact', hashId: 'contact'},
];

export const FOOTER_LINKS = {
  company: [
    {label: 'Home', to: '/', external: false},
    {label: 'About AratReserve', to: '/#about', external: false},
    {label: 'Products', to: '/#products', external: false},
    {label: 'FAQ', to: '/#faq', external: false},
    {label: 'Contact', to: '/contact', external: false},
  ],
  product: [
    {label: 'LockaCourt', to: LOCKACOURT_URLS.home, external: true},
    {label: 'Browse Courts', to: LOCKACOURT_URLS.directory, external: true},
    {label: 'Find a Booking', to: LOCKACOURT_URLS.findBooking, external: true},
    {label: 'For Facility Operators', to: LOCKACOURT_URLS.partners, external: true},
  ],
  policies: [
    {label: 'Privacy Policy', to: '/privacy', external: false},
    {label: 'Website Terms', to: '/terms', external: false},
    {label: 'Booking, Cancellation & Refund Help', to: '/booking-help', external: false},
  ],
} as const;

export const INDUSTRY_USE_CASES = [
  {
    name: 'Sports Facilities',
    status: 'LockaCourt · Currently in Development',
    isCurrentProduct: true,
    summary:
      'Time-slot court availability, online guest booking, and facility schedule management for sports venues.',
  },
  {
    name: 'Clinics',
    status: 'Example Use Case · Future Application',
    isCurrentProduct: false,
    summary:
      'Practitioner calendars, consultation time windows, and patient visit scheduling.',
  },
  {
    name: 'Gyms & Fitness Studios',
    status: 'Example Use Case · Future Application',
    isCurrentProduct: false,
    summary:
      'Scheduled classes, session capacity limits, and trainer availability tracking.',
  },
  {
    name: 'Salons & Personal Care',
    status: 'Example Use Case · Future Application',
    isCurrentProduct: false,
    summary:
      'Service duration booking, staff slot planning, and appointment reminders.',
  },
] as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'what-aratreserve-does',
    question: 'What does AratReserve Reservation Services do?',
    answer:
      'AratReserve Reservation Services is a Philippine software company that builds booking and reservation applications for businesses across industries. Our current focus is developing LockaCourt for sports facilities.',
  },
  {
    id: 'what-lockacourt-does',
    question: 'What is LockaCourt and what is its current status?',
    answer:
      'LockaCourt by AratReserve is our sports facility booking application currently in development. It is designed to help independent court operators manage court availability and reservations, and help players find and reserve court time online.',
    links: [{label: 'Visit LockaCourt', href: LOCKACOURT_URLS.home, external: true}],
  },
  {
    id: 'who-provides-court-access',
    question: 'Who provides court access when a player books on LockaCourt?',
    answer:
      'AratReserve Reservation Services builds and operates the booking software, while independent participating sports facilities manage their venues and provide physical court access for confirmed reservations.',
  },
  {
    id: 'other-industries-status',
    question: 'Are AratReserve products for clinics, gyms, or salons available yet?',
    answer:
      'Not yet. Clinics, gyms, and salons are presented as example use cases where our reservation software approach can apply in the future. LockaCourt is the only product currently in development.',
  },
  {
    id: 'booking-payment-help',
    question: 'How do payments work, and where can I check a booking or get support?',
    answer:
      'Online third-party payment processing on LockaCourt is pending payment provider approval and merchant onboarding. Until online checkout is enabled, payment arrangements follow the participating facility’s instructions. Players can look up bookings at lockacourt.com/find-booking, review our Booking, Cancellation & Refund Help page, or email support@lockacourt.com.',
    links: [
      {label: 'Find My Booking', href: LOCKACOURT_URLS.findBooking, external: true},
      {label: 'Booking, Cancellation & Refund Help', href: '/booking-help', external: false},
      {
        label: `Email ${SITE_CONFIG.lockacourtSupportEmail}`,
        href: `mailto:${SITE_CONFIG.lockacourtSupportEmail}`,
        external: true,
      },
    ],
  },
];

export const ROUTE_SEO: Record<string, PageSeoMetadata> = {
  home: {
    path: '/',
    title: 'AratReserve — Booking & Reservation Software for Businesses',
    description:
      'AratReserve Reservation Services builds booking software for businesses across industries. Explore LockaCourt, our sports facility booking app in development.',
  },
  contact: {
    path: '/contact',
    title: 'Contact & Support — AratReserve Reservation Services',
    description:
      'Contact AratReserve Reservation Services for general business inquiries or reach LockaCourt booking support.',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy — AratReserve Reservation Services',
    description:
      'Privacy notice explaining data handling on aratreserve.com and how booking information is used on LockaCourt.',
  },
  terms: {
    path: '/terms',
    title: 'Website Terms — AratReserve Reservation Services',
    description:
      'Website terms for aratreserve.com, clarifying the role of AratReserve Reservation Services as software builder and participating facilities.',
  },
  bookingHelp: {
    path: '/booking-help',
    title: 'Booking, Cancellation & Refund Help — AratReserve & LockaCourt',
    description:
      'Where to check LockaCourt bookings, understand facility cancellation and refund handling, and contact support.',
  },
};
