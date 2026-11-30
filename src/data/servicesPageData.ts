export interface ServicesPageItem {
  id: string;
  title: string;
  description: string;
  features: string[];
  buttonLabel: string;
  image: string;
  iconImage: string;
  overview: string;
}

export const SERVICES_PAGE_ITEMS: ServicesPageItem[] = [
  {
    id: 'air-freight',
    title: 'Air Freight',
    description:
      'Freight Forwarding, parcel delivery and courier from your door to destinations worldwide, by scheduled and express services.',
    features: [
      'Consolidation',
      'Air Charters',
      'Hand Carry',
      'Dangerous Goods',
      'Packaging',
    ],
    buttonLabel: 'Read More: Air Freight',
    image: '/assets/freightbroker/services/services-1.jpg',
    iconImage: '/assets/freightbroker/services/si-1.png',
    overview:
      'Freightbroker arranges scheduled commercial flights, dedicated air charters, and time-critical hand-carry dispatches—backed by cargo consolidation, compliant packaging, and dangerous goods handling from pickup to final delivery.',
  },
  {
    id: 'ship-freight',
    title: 'Ship Freight',
    description:
      'We provide Sea Freight Service for large shipment in the competitive shipping price to more than 2,000 cities.',
    features: [
      'Sea-Air Service',
      'Full Container Load',
      'Consolidation',
      'Project Cargo',
      'Exclusive Sea Charters',
    ],
    buttonLabel: 'Read More: Ship Freight',
    image: '/assets/freightbroker/services/services-2.jpg',
    iconImage: '/assets/freightbroker/services/si-2.png',
    overview:
      'From full container loads and consolidated ocean freight to project cargo and exclusive sea charters, our ocean desk plans dependable port-to-port and sea-air sailings across more than 2,000 global destinations.',
  },
  {
    id: 'railway-logistics',
    title: 'Railway Logistics',
    description:
      'We pick up from your door and deliver to the destination address anywhere in the country within a few days.',
    features: [
      'Deferred Shipping',
      'Documentation Assistance',
      'Real-Time Tracking',
      'Network of Agent Assistance',
      'Proof of Delivery',
    ],
    buttonLabel: 'Read More: Railway Logistics',
    image: '/assets/freightbroker/services/services-3.jpg',
    iconImage: '/assets/freightbroker/services/si-3.png',
    overview:
      'Door-to-door rail and ground transport supported by nationwide agent assistance, complete shipping documentation, deferred scheduling options, transit visibility, and verified proof of delivery.',
  },
  {
    id: 'warehousing',
    title: 'Warehousing',
    description:
      'We provide Import Service by Air Freight, Sea Freight and Trucking from all over the world.',
    features: [
      'Packing and Crating',
      'Air and Ocean Charter',
      'Exclusive Use Vehicles',
      'Customs Clearance',
      'Warehousing',
    ],
    buttonLabel: 'Read More: Warehousing',
    image: '/assets/freightbroker/services/services-4.jpg',
    iconImage: '/assets/freightbroker/services/si-4.png',
    overview:
      'End-to-end import and storage coordination combining professional packing and crating, customs clearance, exclusive-use trucking, charter capacity, and secure warehousing close to your customers.',
  },
];

export const SERVICES_CALLBACK_OPTIONS = [
  'Air Freight',
  'Ship Freight',
  'Railway Logistics',
  'Warehousing',
];

export const STAT_ICONS: Record<string, string> = {
  'Employees in Team': '/assets/freightbroker/about/ci-1.png',
  'Kilometer Travel Weekly': '/assets/freightbroker/about/ci-2.png',
  'Worldwide Clients': '/assets/freightbroker/about/ci-3.png',
  'Projects Done': '/assets/freightbroker/about/ci-4.png',
};
