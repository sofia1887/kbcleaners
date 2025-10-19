
import { Shirt, Scissors, WashingMachine } from 'lucide-react';
import { IronIcon } from '@/components/icons';
import type { Service, PricingItem, Testimonial } from '@/lib/types';

export const services: Service[] = [
  {
    name: 'Dry Cleaning',
    description: 'Expert care for your delicate garments, using eco-friendly solvents to leave them fresh and spotless.',
    icon: Shirt,
  },
  {
    name: 'Laundry & Fold',
    description: 'A convenient service for your everyday laundry. We wash, dry, and neatly fold your clothes.',
    icon: WashingMachine,
  },
  {
    name: 'Professional Ironing',
    description: 'Get perfectly pressed shirts, trousers, and linens with our professional ironing service.',
    icon: IronIcon,
  },
  {
    name: 'Alterations & Repairs',
    description: 'From simple hems to complex adjustments, our expert tailors can make your clothes fit perfectly.',
    icon: Scissors,
  },
];

export const pricing: PricingItem[] = [
  { item: 'Shirt (Hung)', price: 3.50, category: 'Dry Cleaning' },
  { item: 'Suit (2-piece)', price: 18.00, category: 'Dry Cleaning' },
  { item: 'Dress', price: 15.00, category: 'Dry Cleaning' },
  { item: 'Trousers', price: 8.00, category: 'Dry Cleaning' },
  { item: 'Blouse', price: 7.50, category: 'Dry Cleaning' },
  { item: 'Coat', price: 20.00, category: 'Dry Cleaning' },
  { item: 'Wash & Fold (per lb)', price: 2.50, category: 'Laundry' },
  { item: 'Shirt (Ironed)', price: 2.75, category: 'Specialty' },
  { item: 'Trousers (Hemming)', price: 15.00, category: 'Alterations' },
  { item: 'Jacket (Sleeve Adjustment)', price: 25.00, category: 'Alterations' },
];

export const testimonials: Testimonial[] = [
  {
    quote: "KB Clean is a lifesaver! My suits have never looked better, and the pickup service is incredibly convenient. I can't recommend them enough.",
    name: "Michael R.",
    title: "Busy Professional"
  },
  {
    quote: "The attention to detail is amazing. They got a stubborn wine stain out of my favorite dress that I thought was ruined. Truly magical work!",
    name: "Jessica L.",
    title: "Happy Customer"
  },
  {
    quote: "As a parent, the wash and fold service has given me back hours of my week. Everything comes back perfectly clean and folded. It's a game-changer.",
    name: "David C.",
    title: "Family Man"
  }
];
