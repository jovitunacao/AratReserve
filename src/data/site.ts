import type {ClientWorkItem, NavItem, PageSeoMetadata, RoadmapItem} from '@/src/types/content';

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
  {label: 'About', to: '/about'},
  {label: 'Products', to: '/products'},
  {label: 'Custom Solutions', to: '/custom-solutions'},
];

export const FOOTER_LINKS = {
  company: [
    {label: 'Home', to: '/', external: false},
    {label: 'About', to: '/about', external: false},
    {label: 'Products', to: '/products', external: false},
    {label: 'Custom Solutions', to: '/custom-solutions', external: false},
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

export const LOCKACOURT_PRODUCT = {
  title: 'LockaCourt',
  status: 'Currently in Development',
  summary:
    'LockaCourt is AratReserve’s sports facility booking app for the Philippine market. It gives court operators an affordable way to publish schedules and organize reservations, while letting players check court availability and book playing time online.',
  highlights: [
    {
      title: 'For facility operators',
      detail:
        'Publish court availability, organize reservations in one schedule, and verify player check-ins. Each participating venue manages its own courts and provides physical facility access.',
    },
    {
      title: 'For players',
      detail:
        'Browse participating courts, reserve available hours online, and look up booking references and digital passes on LockaCourt.',
    },
  ],
  imageSrc: '/src/assets/images/editorial_sports_court_1796912832548.jpg',
  imageAlt: 'Daylit indoor pickleball and tennis courts arranged for scheduled court bookings',
} as const;

export const CLIENT_WORK: ClientWorkItem[] = [
  {
    title: 'Clinic Booking System',
    description:
      'A private booking application AratReserve developed for a clinic client to support appointment scheduling.',
  },
  {
    title: 'Salon Booking System',
    description:
      'A private booking application AratReserve developed for a salon client to support service appointments.',
  },
];

export const CUSTOM_SOLUTIONS_INDUSTRIES: string[] = [
  'Sports and recreational facilities',
  'Medical and dental clinics',
  'Beauty salons and wellness centers',
  'Hotels and resorts',
  'Event venues and function halls',
  'Equipment rental businesses',
  'Other appointment and reservation-based businesses',
];

export const CUSTOM_SOLUTION_FEATURES: string[] = [
  'Personalized booking workflows',
  'Branded customer interface',
  'Payment integration',
  'Automated notifications',
  'Reporting and analytics',
  'Administrative dashboard',
  'Staff and schedule management',
  'Other custom workflow',
];

export const PRODUCT_ROADMAP: RoadmapItem[] = [
  {
    title: 'Car Rental Booking',
    status: 'Planned',
    description:
      'Planned booking software intended to help renters choose pickup and return dates while operators manage vehicle availability and reservations.',
  },
];

export const ROUTE_SEO: Record<string, PageSeoMetadata> = {
  home: {
    path: '/',
    title: 'AratReserve — Affordable Booking Software for Philippine Businesses',
    description:
      'AratReserve builds ready-to-use SaaS booking platforms like LockaCourt and customized booking systems for Philippine businesses nationwide.',
  },
  about: {
    path: '/about',
    title: 'About — AratReserve Reservation Services',
    description:
      'Learn why AratReserve Reservation Services started, our mission and vision, and how we build affordable booking software for Philippine businesses.',
  },
  products: {
    path: '/products',
    title: 'Products & Client Work — AratReserve Reservation Services',
    description:
      'Explore LockaCourt for sports facilities, selected private booking applications for clinics and salons, custom booking solutions, and our product roadmap.',
  },
  customSolutions: {
    path: '/custom-solutions',
    title: 'Custom Solutions — AratReserve Reservation Services',
    description:
      'Request a customized booking and reservation management system built around your business workflow—scalable, affordable software serving clients across the Philippines.',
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
