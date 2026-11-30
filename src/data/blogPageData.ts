export interface BlogArticle {
  postId: number;
  category: 'Warehousing' | 'Air Freight' | 'Guides' | 'Ocean Freight' | 'Road Freight';
  title: string;
  author: string;
  date: string;
  comments: string;
  description: string;
  image: string;
  href: string;
}

const BLOG_DETAILS_BASE = 'https://preview.colorlib.com/theme/freightbroker/blog-details.html';

export const BLOG_CATEGORIES = [
  'All',
  'Warehousing',
  'Air Freight',
  'Ocean Freight',
  'Road Freight',
  'Guides',
] as const;

export type BlogCategoryFilter = (typeof BLOG_CATEGORIES)[number];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    postId: 1,
    category: 'Warehousing',
    title: 'Cross-Docking: Moving Freight Without Storing It',
    author: 'Ryan Casey',
    date: 'September 28, 2026',
    comments: '3 Comments',
    description:
      'Goods arrive at one door and leave by another within hours. Here is when cross-docking pays off.',
    image: '/assets/freightbroker/blog/blog-1.jpg',
    href: `${BLOG_DETAILS_BASE}?post=1`,
  },
  {
    postId: 2,
    category: 'Warehousing',
    title: 'How Loading Docks Shape Delivery Times',
    author: 'Ryan Casey',
    date: 'September 21, 2026',
    comments: '2 Comments',
    description:
      'Door schedules, staging lanes and turnaround targets decide whether trucks wait or roll.',
    image: '/assets/freightbroker/blog/blog-2.jpg',
    href: `${BLOG_DETAILS_BASE}?post=2`,
  },
  {
    postId: 3,
    category: 'Air Freight',
    title: 'How to Prepare a Shipment for Air Freight',
    author: 'Ryan Casey',
    date: 'September 14, 2026',
    comments: '5 Comments',
    description:
      'Packing, labelling and paperwork that get cargo onto the right flight the first time.',
    image: '/assets/freightbroker/blog/blog-3.jpg',
    href: `${BLOG_DETAILS_BASE}?post=3`,
  },
  {
    postId: 4,
    category: 'Warehousing',
    title: 'Choosing a Warehouse Location Close to Your Customers',
    author: 'Ryan Casey',
    date: 'September 7, 2026',
    comments: '1 Comment',
    description:
      'Rent is only part of the cost. Distance to customers and ports decides the rest.',
    image: '/assets/freightbroker/blog/blog-4.jpg',
    href: `${BLOG_DETAILS_BASE}?post=4`,
  },
  {
    postId: 5,
    category: 'Guides',
    title: 'Packing Parcels That Survive the Journey',
    author: 'Ryan Casey',
    date: 'August 31, 2026',
    comments: '4 Comments',
    description:
      'Double-walled cartons, void fill and the drop test every packer should know.',
    image: '/assets/freightbroker/blog/blog-5.jpg',
    href: `${BLOG_DETAILS_BASE}?post=5`,
  },
  {
    postId: 6,
    category: 'Ocean Freight',
    title: 'Full Container or Shared Container: Which Suits Your Cargo?',
    author: 'Ryan Casey',
    date: 'August 24, 2026',
    comments: '6 Comments',
    description:
      'When a full container load is cheaper than paying by the cubic metre, and when it is not.',
    image: '/assets/freightbroker/blog/blog-6.jpg',
    href: `${BLOG_DETAILS_BASE}?post=6`,
  },
  {
    postId: 7,
    category: 'Road Freight',
    title: 'Planning the Last Mile for City Deliveries',
    author: 'Ryan Casey',
    date: 'August 17, 2026',
    comments: '2 Comments',
    description:
      'Smaller vans, tighter time windows and routes that avoid the morning rush.',
    image: '/assets/freightbroker/blog/blog-7.jpg',
    href: `${BLOG_DETAILS_BASE}?post=7`,
  },
  {
    postId: 8,
    category: 'Guides',
    title: 'Shipping Fresh Produce: Keeping the Cold Chain Intact',
    author: 'Ryan Casey',
    date: 'August 10, 2026',
    comments: '3 Comments',
    description:
      'Temperature logging, pre-cooled trailers and quick handovers keep produce fresh.',
    image: '/assets/freightbroker/blog/blog-8.jpg',
    href: `${BLOG_DETAILS_BASE}?post=8`,
  },
  {
    postId: 9,
    category: 'Road Freight',
    title: 'Same-Day Courier Services Explained',
    author: 'Ryan Casey',
    date: 'August 3, 2026',
    comments: '1 Comment',
    description:
      'Dedicated riders and direct routes for documents and urgent parts.',
    image: '/assets/freightbroker/blog/blog-9.jpg',
    href: `${BLOG_DETAILS_BASE}?post=9`,
  },
];
