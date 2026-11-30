export interface AboutGalleryImage {
  src: string;
  alt: string;
}

export interface AboutStatItem {
  value: string;
  unit?: string;
  label: string;
  description: string;
  icon: string;
}

export interface AboutBenefitItem {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface CompanyStatement {
  id: 'history' | 'mission' | 'vision';
  title: string;
  description: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  initials: string;
}

export const ABOUT_GALLERY_IMAGES: AboutGalleryImage[] = [
  {
    src: '/assets/freightbroker/about/ac-1.jpg',
    alt: 'Freightbroker air and ground cargo handling operations',
  },
  {
    src: '/assets/freightbroker/about/ac-2.jpg',
    alt: 'Freightbroker logistics coordination and warehouse inventory',
  },
  {
    src: '/assets/freightbroker/about/ac-3.jpg',
    alt: 'Freightbroker container freight and transport dispatch',
  },
];

export const ABOUT_STATS: AboutStatItem[] = [
  {
    value: '9,123',
    label: 'Employees in Team',
    description: 'Brokers, drivers and warehouse staff working for our customers.',
    icon: '/assets/freightbroker/about/ci-1.png',
  },
  {
    value: '70,102',
    unit: 'km',
    label: 'Kilometer Travel Weekly',
    description: 'Driven every week by the carriers we book for you.',
    icon: '/assets/freightbroker/about/ci-2.png',
  },
  {
    value: '1,254',
    label: 'Worldwide Clients',
    description: 'Businesses that ship with us, from small importers to retailers.',
    icon: '/assets/freightbroker/about/ci-3.png',
  },
  {
    value: '20,254',
    label: 'Projects Done',
    description: 'Shipments delivered since we opened our first office.',
    icon: '/assets/freightbroker/about/ci-4.png',
  },
];

export const ABOUT_BENEFITS: AboutBenefitItem[] = [
  {
    id: 'warehouse-storage',
    title: 'Warehouse Storage',
    description: 'Order tendering is an initial stage of the transportation process.',
    icon: '/assets/freightbroker/chooseus/ci-1.png',
  },
  {
    id: 'security-cargo',
    title: 'Security Cargo',
    description: 'While your freight is in transit, a 3PL tracks and manages it.',
    icon: '/assets/freightbroker/chooseus/ci-2.png',
  },
  {
    id: 'easy-payment',
    title: 'Easy Payment',
    description: 'After tendering the load, freight brokers will place your.',
    icon: '/assets/freightbroker/chooseus/ci-3.png',
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description: 'Carrier agrees to spot or drop trailers or vehicles at.',
    icon: '/assets/freightbroker/chooseus/ci-4.png',
  },
];

export const COMPANY_STATEMENTS: CompanyStatement[] = [
  {
    id: 'history',
    title: 'History',
    description:
      'We started in 1998 with one truck and a phone. Today we book air, ocean, rail and road freight for businesses of every size.',
  },
  {
    id: 'mission',
    title: 'Mission',
    description:
      'To move our customers\u2019 goods safely and on time, with one contact person and one clear invoice for every shipment.',
  },
  {
    id: 'vision',
    title: 'Vision',
    description:
      'A supply chain our customers never have to think about, because every shipment arrives when we said it would.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'mila-carter',
    name: 'Mila Carter',
    role: 'Support',
    image: '/assets/freightbroker/team/team-1.jpg',
    initials: 'MC',
  },
  {
    id: 'daniel-reyes',
    name: 'Daniel Reyes',
    role: 'Freight Broker',
    image: '/assets/freightbroker/team/team-2.jpg',
    initials: 'DR',
  },
  {
    id: 'becky-turner',
    name: 'Becky Turner',
    role: 'Warehouse Lead',
    image: '/assets/freightbroker/team/team-3.jpg',
    initials: 'BT',
  },
  {
    id: 'martin-okafor',
    name: 'Martin Okafor',
    role: 'Fleet Manager',
    image: '/assets/freightbroker/team/team-4.jpg',
    initials: 'MO',
  },
];
