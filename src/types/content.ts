export interface NavItem {
  label: string;
  to: string;
}

export interface ClientWorkItem {
  title: string;
  description: string;
}

export interface RoadmapItem {
  title: string;
  status: 'Planned';
  description: string;
}

export interface PageSeoMetadata {
  path: string;
  title: string;
  description: string;
}
