export interface StatItem {
  value: string;
  unit?: string;
  label: string;
  caption: string;
}

export interface PartnerItem {
  name: string;
  logo: string;
  width: number;
  height: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  serviceOption: string;
  description: string;
  image: string;
  highlights: string[];
  details: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  image: string;
  scope: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  description: string;
  image: string;
  originalUrl: string;
  summaryPoints: string[];
}

export const CONTACT_INFO = {
  company: 'Freightbroker',
  phone: '+1 (555) 014-2290',
  phoneHref: 'tel:+15550142290',
  address: '120 Freightway Avenue, Harbor City',
  email: 'info@example.com',
  emailHref: 'mailto:info@example.com',
};

export const COMPANY_STATS: StatItem[] = [
  {
    value: '9,123',
    label: 'Employees in Team',
    caption: 'Brokers, drivers and warehouse staff working for our customers.',
  },
  {
    value: '70,102',
    unit: 'km',
    label: 'Kilometer Travel Weekly',
    caption: 'Driven every week by the carriers we book for you.',
  },
  {
    value: '1,254',
    label: 'Worldwide Clients',
    caption: 'Businesses that ship with us, from small importers to retailers.',
  },
  {
    value: '20,254',
    label: 'Projects Done',
    caption: 'Shipments delivered since we opened our first office.',
  },
];

export const TRUSTED_PARTNERS: PartnerItem[] = [
  { name: 'NorthLane', logo: '/assets/freightbroker/about/partner-1.svg', width: 128, height: 45 },
  { name: 'Harbor & Rail', logo: '/assets/freightbroker/about/partner-2.svg', width: 105, height: 46 },
  { name: 'Cargo', logo: '/assets/freightbroker/about/partner-3.svg', width: 77, height: 43 },
  { name: 'Port & Pier', logo: '/assets/freightbroker/about/partner-4.svg', width: 99, height: 50 },
  { name: 'Bluepeak', logo: '/assets/freightbroker/about/partner-5.svg', width: 152, height: 29 },
  { name: 'TransitCo', logo: '/assets/freightbroker/about/partner-6.svg', width: 145, height: 51 },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'air-freight',
    title: 'Air Freight',
    serviceOption: 'Air Freight',
    description:
      'Time-critical cargo booked on scheduled and charter flights, with door-to-door collection and customs paperwork.',
    image: '/assets/freightbroker/services/services-1.jpg',
    highlights: [
      'Scheduled and charter flight booking',
      'Door-to-door collection and delivery',
      'Customs documentation and clearance support',
    ],
    details:
      'When production lines or urgent orders cannot wait, Freightbroker coordinates direct capacity on scheduled commercial flights and dedicated cargo charters, managing pickup, export documentation, and destination customs clearance.',
  },
  {
    id: 'ship-freight',
    title: 'Ship Freight',
    serviceOption: 'Ship Freight',
    description:
      'Full and shared container loads between major ports, with tracking from loading to final delivery.',
    image: '/assets/freightbroker/services/services-2.jpg',
    highlights: [
      'Full container loads (FCL) and shared loads (LCL)',
      'Port-to-port and port-to-door scheduling',
      'Coordinated loading and vessel milestone updates',
    ],
    details:
      'We plan ocean freight sailings between major international ports for importers and exporters, coordinating container loading, port drayage, and delivery appointments before the vessel docks.',
  },
  {
    id: 'railway-logistics',
    title: 'Railway Logistics',
    serviceOption: 'Railway Logistics',
    description:
      'Rail and road transport for heavy and bulky freight, planned around your production schedule.',
    image: '/assets/freightbroker/services/services-3.jpg',
    highlights: [
      'Combined rail and road intermodal corridors',
      'Heavy, oversized, and bulk freight capacity',
      'Dispatch aligned to plant and warehouse schedules',
    ],
    details:
      'Our brokers combine rail haulage with regional trucking to move heavy industrial goods, machinery, and high-volume commodities reliably on your production calendar.',
  },
  {
    id: 'warehousing',
    title: 'Warehousing',
    serviceOption: 'Warehousing',
    description:
      'Secure storage, pick and pack and cross-docking in warehouses close to your customers.',
    image: '/assets/freightbroker/services/services-4.jpg',
    highlights: [
      'Secure short- and long-term cargo storage',
      'Pick, pack, and order staging operations',
      'Rapid cross-docking close to key markets',
    ],
    details:
      'Position inventory closer to regional stores and distribution routes with Freightbroker warehousing—supporting order staging, pick and pack fulfillment, and same-day cross-docking.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'warehouse-storage',
    title: 'Warehouse Storage',
    description: 'Order tendering is an initial stage of the transportation process.',
  },
  {
    id: 'security-cargo',
    title: 'Security Cargo',
    description: 'While your freight is in transit, a 3PL tracks and manages it.',
  },
  {
    id: 'easy-payment',
    title: 'Easy Payment',
    description: 'After tendering the load, freight brokers coordinate carrier placement and clear billing.',
  },
  {
    id: 'fast-delivery',
    title: 'Fast Delivery',
    description: 'Carrier agrees to spot or drop trailers and vehicles directly at your facility.',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'freight-forwarder',
    title: 'Freight Forwarder',
    description:
      'Air and ocean bookings for an electronics distributor, with customs clearance at both ends.',
    image: '/assets/freightbroker/projects/projects-2.jpg',
    scope: 'Multi-modal Air & Ocean Forwarding',
  },
  {
    id: 'import-export',
    title: 'Import-Export',
    description:
      'Container shipments for a food exporter, including cold storage and certificates of origin.',
    image: '/assets/freightbroker/projects/projects-3.jpg',
    scope: 'Export Containers & Cold Storage',
  },
  {
    id: 'agricultural-truck',
    title: 'Agricultural Truck',
    description:
      'Seasonal haulage for a grain cooperative: trucks booked ahead of harvest and routed to the nearest silo.',
    image: '/assets/freightbroker/projects/projects-4.jpg',
    scope: 'Dedicated Regional Road Haulage',
  },
  {
    id: 'freight-carrier',
    title: 'Freight Carrier',
    description:
      'Dedicated trucks for a furniture importer: weekly loads from port to three regional stores.',
    image: '/assets/freightbroker/projects/projects-1.jpg',
    scope: 'Port Drayage & Store Distribution',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'steve-smith',
    quote:
      'They found space on a flight the same afternoon our parts order went wrong, cleared customs overnight and had the cartons on our line by morning.',
    name: 'Steve Smith',
    role: 'Plant Manager, Corvel Machining',
    initials: 'SS',
  },
  {
    id: 'eric-carson',
    quote:
      'Our weekly container from the port used to arrive whenever it arrived. Freightbroker plans it with us now, and the stores know the delivery day before the ship docks.',
    name: 'Eric Carson',
    role: 'Operations Manager, Brightline Furniture',
    initials: 'EC',
  },
];

export const NEWS_ARTICLES: ArticleItem[] = [
  {
    id: 'post-1',
    title: 'Cross-Docking: Moving Freight Without Storing It',
    category: 'Warehousing',
    author: 'Ryan Casey',
    date: 'September 28, 2026',
    description:
      'Goods arrive at one door and leave by another within hours. Here is when cross-docking pays off.',
    image: '/assets/freightbroker/latest/latest-1.jpg',
    originalUrl: 'https://preview.colorlib.com/theme/freightbroker/blog-details.html?post=1',
    summaryPoints: [
      'Direct inbound-to-outbound sorting eliminates intermediate put-away and storage dwell time.',
      'Best suited for predictable replenishment schedules, retail store distributions, and perishable stock.',
      'Requires synchronized inbound arrival windows and pre-labelled pallets to keep staging lanes clear.',
    ],
  },
  {
    id: 'post-2',
    title: 'How Loading Docks Shape Delivery Times',
    category: 'Warehousing',
    author: 'Ryan Casey',
    date: 'September 21, 2026',
    description:
      'Door schedules, staging lanes and turnaround targets decide whether trucks wait or roll.',
    image: '/assets/freightbroker/latest/latest-2.jpg',
    originalUrl: 'https://preview.colorlib.com/theme/freightbroker/blog-details.html?post=2',
    summaryPoints: [
      'Appointment scheduling prevents peak-hour yard congestion and reduces carrier detention.',
      'Pre-staged outbound loads allow drivers to inspect, seal, and depart within tighter turnaround windows.',
      'Clear door assignment communication between brokers and warehouse teams keeps multi-stop routes on time.',
    ],
  },
  {
    id: 'post-7',
    title: 'Planning the Last Mile for City Deliveries',
    category: 'Road Freight',
    author: 'Ryan Casey',
    date: 'August 17, 2026',
    description:
      'Smaller vans, tighter time windows and routes that avoid the morning rush.',
    image: '/assets/freightbroker/latest/latest-3.jpg',
    originalUrl: 'https://preview.colorlib.com/theme/freightbroker/blog-details.html?post=7',
    summaryPoints: [
      'Urban delivery zones often require compact vehicles suited for narrow streets and loading curbs.',
      'Staggering early-morning and mid-day dispatch slots avoids peak commuter corridors.',
      'Consolidating shipments at perimeter cross-dock facilities lowers per-stop urban transit mileage.',
    ],
  },
];

export const SERVICE_OPTIONS = [
  'Air Freight',
  'Ship Freight',
  'Railway Logistics',
  'Warehousing',
  'Customs Clearance',
];
