/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceCard, PortfolioItem, PricingPackage, Testimonial } from './types';

export const servicesData: ServiceCard[] = [
  {
    id: 'wedding',
    title: 'Wedding Photography',
    description: 'Documenting your sacred vows and heartfelt celebrations with an elegant, fine-art editorial perspective.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    iconName: 'Heart',
    details: [
      'Full day story coverage',
      'High-resolution edited digital gallery',
      'Art direction & styling consultation',
      'Online password-protected archives'
    ]
  },
  {
    id: 'pre-wedding',
    title: 'Pre-Wedding Shoot',
    description: 'Bespoke love story sessions in breathtaking destination locations, capturing raw, intimate chemistry.',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    iconName: 'Camera',
    details: [
      'Multi-location sunset shoots',
      'Styling and apparel coordination',
      'Cinematic color graded digital files',
      'Social teaser trailer photography'
    ]
  },
  {
    id: 'baby',
    title: 'Baby Shoot',
    description: 'Delicate, artistic newborn and toddler sessions, preserved with extreme care, patience, and soft natural light.',
    image: 'https://images.unsplash.com/photo-1544126592-807daf215a35?auto=format&fit=crop&w=800&q=80',
    iconName: 'Sparkles',
    details: [
      'Temperature-controlled, safe studio space',
      'Handcrafted props and cozy wraps',
      'Posing expertise for babies',
      'Keepsake memory print packages'
    ]
  },
  {
    id: 'maternity',
    title: 'Maternity Session',
    description: 'Celebrating the divine journey of motherhood through elegant silhouette work and ethereal natural light.',
    image: 'https://images.unsplash.com/photo-1551817958-c11488c1482f?auto=format&fit=crop&w=800&q=80',
    iconName: 'Flower',
    details: [
      'Access to couture maternity gowns',
      'Partner & sibling inclusions',
      'Warm golden hour lighting focus',
      'Retouched high-fashion fine art prints'
    ]
  },
  {
    id: 'birthday',
    title: 'Birthday Events',
    description: 'Capturing the vibrant energy, authentic laughter, and high-spirited joy of your milestone celebrations.',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=800&q=80',
    iconName: 'Gift',
    details: [
      'Candid documentary coverage',
      'Detail shots of decor, cakes & vibes',
      'Group portrait captures',
      'Rapid 48-hour preview delivery'
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    description: 'Sleek, professional coverage of summits, launches, galas, and keynotes, tailored for premium brand assets.',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    iconName: 'Briefcase',
    details: [
      'Discreet and efficient coverage',
      'Fast-turnaround PR & media-ready assets',
      'Sponsor branding & keynote coverage',
      'Full commercial rights included'
    ]
  }
];

export const portfolioData: PortfolioItem[] = [
  {
    id: 'p1',
    category: 'wedding',
    title: 'Vows in Tuscany',
    location: 'Florence, Italy',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p2',
    category: 'pre-wedding',
    title: 'Ethereal Shorelines',
    location: 'Amalfi Coast',
    image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  },
  {
    id: 'p3',
    category: 'portrait',
    title: 'Golden Hour Silhouette',
    location: 'Studio A',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  },
  {
    id: 'p4',
    category: 'baby',
    title: 'Dreaming of Whales',
    location: 'Private Residence',
    image: 'https://images.unsplash.com/photo-1544126592-807daf215a35?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'square'
  },
  {
    id: 'p5',
    category: 'drone',
    title: 'Canyon Curves from Above',
    location: 'Utah Deserts',
    image: 'https://images.unsplash.com/photo-1508873696983-2df519f0397e?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p6',
    category: 'corporate',
    title: 'The Tech Vision Summit',
    location: 'San Francisco, CA',
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p7',
    category: 'wedding',
    title: 'The Cathedral Glow',
    location: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  },
  {
    id: 'p8',
    category: 'portrait',
    title: 'Monochrome Editorial',
    location: 'Milano District',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  },
  {
    id: 'p9',
    category: 'drone',
    title: 'Emerald Forest Trail',
    location: 'Oregon Wilderness',
    image: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p10',
    category: 'baby',
    title: 'Infant Light',
    location: 'Baby Studio B',
    image: 'https://images.unsplash.com/photo-1532712938310-34cb3982ef74?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'square'
  },
  {
    id: 'p11',
    category: 'pre-wedding',
    title: 'Rooftop Serenade',
    location: 'New York Skyline',
    image: 'https://images.unsplash.com/photo-1519225495810-7512c696505a?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'landscape'
  },
  {
    id: 'p12',
    category: 'corporate',
    title: 'Keynote Spotlight',
    location: 'Chicago Center',
    image: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=800&q=80',
    aspectRatio: 'portrait'
  }
];

export const pricingPackages: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    price: '$850',
    hours: 4,
    photos: '150+ Edited Photos',
    drone: false,
    album: false,
    features: [
      'Single Senior Photographer',
      '4 Hours of Continuous Coverage',
      '150+ Signature High-Res Files',
      'Digital Private Web Gallery',
      'Print Release Certificate',
      'Standard 14-Day Delivery'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '$1,850',
    hours: 8,
    photos: '400+ Edited Photos',
    drone: true,
    album: true,
    isHighlighted: true,
    features: [
      'Two Senior Photographers',
      '8 Hours of Continuous Coverage',
      '400+ Fine-Art Edited Files',
      '4K Cinematic Drone Coverage Included',
      'Handcrafted Premium Heirloom Album',
      'Pre-Shoot Planning & Moodboard',
      'Express 7-Day Gallery Delivery'
    ]
  },
  {
    id: 'luxury',
    name: 'Luxury',
    price: '$3,400',
    hours: 12,
    photos: '800+ Edited Photos',
    drone: true,
    album: true,
    features: [
      'Julian Vance (Lead) + 2 Photographers',
      'Full Day Coverage (Up to 12 Hours)',
      '800+ Exquisite Editorial Edited Files',
      'Comprehensive FPV Drone Cinematography',
      'Two Fine-Art Heirloom Leather Albums',
      'Pre-Wedding Consultation & Portrait Session',
      'Express 3-Day Delivery with Keepsake USB',
      'Complimentary Custom Wall Art Canvas Print'
    ]
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 't1',
    name: 'Victoria & Arthur',
    role: 'Wedding Clients',
    rating: 5,
    review: 'Julian and the Halo Studio team turned our wedding into an absolute masterpiece. Every single image looks like it belongs on the front cover of Vogue. Their discretion and artistic eye are unparalleled.',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't2',
    name: 'Marcus Thorne',
    role: 'CEO, Apex Ventures',
    rating: 5,
    review: 'Outstanding corporate summit photography. They completely understood our branding goals and produced modern, slick assets that we started using immediately for press releases. Utterly professional.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't3',
    name: 'Elena Rostova',
    role: 'Maternity Client',
    rating: 5,
    review: 'I felt so beautiful and comfortable during my maternity shoot. The studio light was warm and ethereal, and Julian patiently guided me through every pose. These are family treasures forever.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80'
  },
  {
    id: 't4',
    name: 'Devon & Clara',
    role: 'Pre-Wedding Clients',
    rating: 5,
    review: 'The Amalfi coast adventure was magical! We ran on the cliffs and danced on boats, and they captured it all with effortless cinematic grace. If you want luxury memories, this is it.',
    image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80'
  }
];
