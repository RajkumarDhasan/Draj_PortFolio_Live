// Homepage summaries in the order the work is presented.
// Every statement here is either confirmed by Rajkumar or visible in the
// design files. Unverified claims from the old site (research counts,
// ratings, speed or revenue outcomes, design-system counts) are not used.
import type { ImageMetadata } from 'astro';
import taggoLogo from '../assets/logos/taggo.png';
import theeventsLogo from '../assets/logos/theevents.png';
import { taggoSteps } from './taggo';
import eventsHome from '../assets/theevents/buyer/01-home.png';
import nomaBuilder from '../assets/noma/builder-en-04.png';
import tradingHome from '../assets/trading/home-en.png';
import tradingMarkets from '../assets/trading/markets-en.png';
import tradingDetail from '../assets/trading/detail-en.png';

export type Screen = { image: ImageMetadata; alt: string };

export type ProjectSummary = {
  slug: 'taggo' | 'trading' | 'theevents' | 'esanad' | 'noma';
  name: string;
  logo?: ImageMetadata;
  category: string;
  status: string;
  promise: string;
  role: string;
  decisions: string[];
  accent: string;
  onAccent: string;
  screens: Screen[];
  /** Taggo keeps the playing device the homepage already had */
  player?: boolean;
  transitionName: string;
};

export const projects: ProjectSummary[] = [
  {
    slug: 'taggo',
    name: 'Taggo',
    logo: taggoLogo,
    category: 'Mobility',
    status: 'Published on iOS and Android',
    promise: 'Booking, cancelling and recovering a car, with the cost clear before you commit.',
    role: 'UX/UI designer · customer and driver apps',
    decisions: [
      'Fare and payment shown before you book',
      'Cancellation fee and its reason shown before you cancel',
      'A recovery job pauses when the price changes, until the customer approves',
    ],
    accent: '#f0dd50',
    onAccent: '#17130f',
    screens: taggoSteps,
    player: true,
    transitionName: 'taggo-device',
  },
  {
    slug: 'trading',
    name: 'Trading app',
    category: 'Fintech · UAE markets',
    status: 'Design exploration',
    promise: 'A clearer way to understand a portfolio, explore ADX and DFM, and research a stock before acting.',
    role: 'Product design · English and Arabic',
    decisions: [
      'Separate personal value from market context',
      'Show venue, session and data freshness next to prices',
      'Keep financial figures readable in Arabic layouts',
    ],
    accent: '#75c7f4',
    onAccent: '#112034',
    screens: [
      { image: tradingHome, alt: 'Trading app English home design with portfolio, UAE market snapshot and watchlist.' },
      { image: tradingMarkets, alt: 'Trading app Markets design with ADX and DFM selection and market status.' },
      { image: tradingDetail, alt: 'Trading app stock detail design with quote, market status and sample price history.' },
    ],
    transitionName: 'trading-device',
  },
  {
    slug: 'theevents',
    name: 'TheEvents',
    logo: theeventsLogo,
    category: 'E-commerce',
    status: 'Published on iOS and Android',
    promise: 'One shopping app for buyers, vendors and the makeup artists who promote products.',
    role: 'Product designer · buyer app and vendor tools',
    decisions: [
      'Search and curated collections lead the home screen',
      'Artists’ looks link straight to the products used',
      'Vendor registration in seven clear steps',
    ],
    accent: '#f3a195',
    onAccent: '#17130f',
    screens: [
      {
        image: eventsHome,
        alt: 'TheEvents home screen with a search field, a featured perfume, occasions such as Wedding and Eid Mubarak, and curated collections.',
      },
    ],
    transitionName: 'theevents-device',
  },
  {
    slug: 'esanad',
    name: 'eSanad',
    category: 'Product design',
    status: 'In progress',
    promise: 'A new product story is taking shape. The case study will follow as the work develops.',
    role: 'Case study in progress',
    decisions: [],
    accent: '#b8a2ff',
    onAccent: '#17130f',
    screens: [],
    transitionName: 'esanad-device',
  },
  {
    slug: 'noma',
    name: 'Noma',
    category: 'Food ordering',
    status: 'Not yet released',
    promise: 'Order coffee ahead, or build a drink ingredient by ingredient, in English or Arabic.',
    role: 'UX/UI designer · English and Arabic',
    decisions: [
      'A drink builder with a live cup and a running price',
      'Pickup-first checkout: store, name and payment on one screen',
      'Every component built for both reading directions',
    ],
    accent: '#f3e9e1',
    onAccent: '#5b3a29',
    screens: [
      {
        image: nomaBuilder,
        alt: 'Noma drink builder for a flat white: a cup illustration fills with coffee and milk, with steps for milk and sugar and an Add to order button showing AED 31.',
      },
    ],
    transitionName: 'noma-device',
  },
];

export const experience = [
  { role: 'Senior UI/UX Designer', org: 'Kief Consultancies & Technologies', place: 'Abu Dhabi', when: 'May 2024 – present' },
  { role: 'UI/UX Designer', org: 'Hubble Web Technologies', place: 'Dubai', when: 'Dec 2022 – Dec 2023' },
  { role: 'UI/UX Designer', org: 'BitsnPixs', place: 'India', when: 'Feb 2019 – Jun 2022' },
];

export const education = [
  { title: 'BCA, Computer Applications', org: 'MS University', when: '' },
  { title: 'MBA', org: 'Bharathiyar University', when: '' },
];

export const skills = [
  'Information architecture',
  'User flows',
  'Interaction and interface design',
  'Prototyping',
  'Design systems',
  'English and Arabic (RTL) layouts',
  'Figma',
  'Developer handoff',
];

export const contact = {
  email: 'drajkumar13@gmail.com',
  linkedin: 'https://www.linkedin.com/in/draj-kumar',
  location: 'Abu Dhabi, UAE',
  phone: '+971 54 264 4838',
  phoneHref: 'tel:+971542644838',
};
