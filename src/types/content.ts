export interface NavItem {
  label: string;
  to: string;
  hashId?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  links?: Array<{
    label: string;
    href: string;
    external?: boolean;
  }>;
}

export interface PageSeoMetadata {
  path: string;
  title: string;
  description: string;
}
