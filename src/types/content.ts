export interface NavItem {
  label: string;
  to: string;
  hashId?: string;
}

export interface BookingAppTab {
  id: 'lockacourt' | 'clinic-booking' | 'salon-booking' | 'car-rental-booking';
  label: string;
  status: 'Currently in Development' | 'Planned';
  summary: string;
  highlights?: Array<{
    title: string;
    detail: string;
  }>;
  isLiveProduct: boolean;
  externalUrl?: string;
  externalLabel?: string;
  secondaryExternalUrl?: string;
  secondaryExternalLabel?: string;
  imageSrc?: string;
  imageAlt?: string;
}

export interface PageSeoMetadata {
  path: string;
  title: string;
  description: string;
}
