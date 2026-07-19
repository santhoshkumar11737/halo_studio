/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ServiceCard {
  id: string;
  title: string;
  description: string;
  image: string;
  iconName: string; // Dynamic icon rendering name
  details: string[];
}

export type PortfolioCategory = 'all' | 'wedding' | 'pre-wedding' | 'portrait' | 'baby' | 'drone' | 'corporate';

export interface PortfolioItem {
  id: string;
  category: PortfolioCategory;
  title: string;
  location: string;
  image: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
}

export interface PricingPackage {
  id: string;
  name: string;
  price: string;
  hours: number;
  photos: string;
  drone: boolean;
  album: boolean;
  features: string[];
  isHighlighted?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  review: string;
  image: string;
}

export interface BookingState {
  eventType: string;
  packageId: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  customerLocation: string;
  notes: string;
}
