import type {BookingAppTab, NavItem, PageSeoMetadata} from '@/src/types/content';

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
];

export const FOOTER_LINKS = {
  company: [
    {label: 'Home', to: '/', external: false},
    {label: 'About', to: '/#about', external: false},
    {label: 'Products', to: '/#products', external: false},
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

export const BOOKING_APPS: BookingAppTab[] = [
  {
    id: 'lockacourt',
    label: 'LockaCourt',
    status: 'Currently in Development',
    summary:
      'LockaCourt is our sports facility booking application. It helps independent court operators publish court schedules and organize reservations, while giving players a clear way to check open court availability and book playing time online.',
    highlights: [
      {
        title: 'For facility operators',
        detail:
          'Publish court availability, manage reservations in one schedule, and verify player check-ins. Each participating venue manages its own courts and provides physical facility access.',
      },
      {
        title: 'For players',
        detail:
          'Browse participating courts, reserve available hours online, and look up booking references and digital passes on LockaCourt.',
      },
    ],
    isLiveProduct: true,
    externalUrl: LOCKACOURT_URLS.home,
    externalLabel: 'Visit LockaCourt',
    secondaryExternalUrl: LOCKACOURT_URLS.findBooking,
    secondaryExternalLabel: 'Find a Booking',
    imageSrc: '/src/assets/images/editorial_sports_court_1796912832548.jpg',
    imageAlt: 'Daylit indoor pickleball and tennis courts arranged for scheduled court bookings',
  },
  {
    id: 'clinic-booking',
    label: 'Clinic Booking',
    status: 'Planned',
    summary:
      'Help clinics manage appointment requests, staff schedules, and available time slots.',
    isLiveProduct: false,
  },
  {
    id: 'salon-booking',
    label: 'Salon Booking',
    status: 'Planned',
    summary:
      'Let clients choose a service and stylist while the salon manages appointments in a shared calendar.',
    isLiveProduct: false,
  },
  {
    id: 'car-rental-booking',
    label: 'Car Rental Booking',
    status: 'Planned',
    summary:
      'Let renters choose pickup and return dates while operators manage vehicle availability and reservations.',
    isLiveProduct: false,
  },
];

export const ROUTE_SEO: Record<string, PageSeoMetadata> = {
  home: {
    path: '/',
    title: 'AratReserve — Booking Apps for Businesses',
    description:
      'AratReserve Reservation Services builds booking software for reservations, appointments, and scheduled services. Explore LockaCourt, our sports facility app in development.',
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
