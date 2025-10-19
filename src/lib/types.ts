import type { LucideIcon } from "lucide-react";

export type Service = {
  name: string;
  description: string;
  icon: React.ComponentType<React.SVGProps<SVGSVGElement>> | LucideIcon;
};

export type PricingItem = {
  item: string;
  price: number;
  category: "Dry Cleaning" | "Laundry" | "Specialty" | "Alterations";
};

export type OrderItem = {
  id: string;
  name: string;
  quantity: number;
  price: number;
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
};
