import heroBg from '../assets/images/hero-bg.jpg';
import slotBg from '../assets/images/slot-bg.jpg';
import brandLogo from '../assets/images/brand-logo.png';
import serviceChefs from '../assets/images/service-chefs.jpg';
import serviceCleaning from '../assets/images/service-cleaning.jpg';
import serviceDrivers from '../assets/images/service-drivers.jpg';
import aboutMonogram from '../assets/images/about-monogram.jpg';
import footerLogo from '../assets/images/footer-logo.jpg';

export const BRAND_ASSETS = {
  heroBg,
  slotBg,
  brandLogo,
  aboutMonogram,
  footerLogo,
};

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image?: string;
  imageAlt: string;
  imageClassName?: string;
  illustrationKey?: 'handymen' | 'errands' | 'event-planning';
  pillWidthPx: number;
}

export const PRIMARY_SERVICES: ServiceItem[] = [
  {
    id: 'chefs',
    title: 'Chefs',
    description: 'Fresh home meals, weekly meal prep and private chef service.',
    image: serviceChefs,
    imageAlt: 'Chef cooking in a professional kitchen',
    pillWidthPx: 151,
  },
  {
    id: 'cleaning',
    title: 'Cleaning & Home Care',
    description: 'Spotless routine upkeep, deep cleaning and tidy-ups on your schedule.',
    image: serviceCleaning,
    imageAlt: 'Cleaners tidying a bright office',
    pillWidthPx: 380,
  },
  {
    id: 'drivers',
    title: 'Drivers',
    description: 'Reliable rides, airport drivers and punctual daily support.',
    image: serviceDrivers,
    imageAlt: 'Smiling driver giving a thumbs up from his car',
    imageClassName: 'fill',
    pillWidthPx: 227,
  },
];

export const EXTRA_SERVICES: ServiceItem[] = [
  {
    id: 'handymen',
    title: 'Handymen',
    description: 'Repairs, fittings and fixes done properly by trusted hands.',
    imageAlt: 'Handymen',
    illustrationKey: 'handymen',
    pillWidthPx: 227,
  },
  {
    id: 'errands',
    title: 'Errands',
    description: 'Shopping, pick-ups and drop-offs handled so your time stays yours.',
    imageAlt: 'Errands',
    illustrationKey: 'errands',
    pillWidthPx: 227,
  },
  {
    id: 'event-planning',
    title: 'Event Planning',
    description: 'From intimate dinners to big celebrations, planned from start to finish.',
    imageAlt: 'Event planning',
    illustrationKey: 'event-planning',
    pillWidthPx: 290,
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const HOW_IT_WORKS_STEPS: ProcessStep[] = [
  {
    number: '1',
    title: 'Pick your service',
    description:
      'Select your preferred category. Choose a chef, home care, driver and more based on what you need today.',
  },
  {
    number: '2',
    title: 'Book in a tap',
    description:
      'Book a service in one tap, tell us what you need and we\u2019ll handle the rest.',
  },
  {
    number: '3',
    title: 'Get it handled',
    description:
      'Sit back, relax and watch our reliable professionals take care of the job on time.',
  },
];

export const WHATSAPP_BOOK_URL =
  'https://wa.me/2347065580165?text=Hello%20Trade%20All%20Services%2C%20I%20would%20like%20to%20book%20a%20service.';

export const CONTACT_INFO = {
  phoneDisplay: '+234 (0) 7065580165',
  phoneHref: 'tel:+2347065580165',
  email: 'tradeitall127@gmail.com',
  emailHref: 'mailto:tradeitall127@gmail.com',
  whatsappHref: 'https://wa.me/2347065580165',
  socialHandle: '@trade it all hub',
};
