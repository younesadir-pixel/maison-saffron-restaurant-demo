export const MENU_CATEGORIES = ["Starters", "Mains", "Desserts", "Drinks"] as const;
export type MenuCategoryLabel = (typeof MENU_CATEGORIES)[number];

export const RESERVATION_STATUSES = ["pending", "confirmed", "cancelled"] as const;
export type ReservationStatusType = (typeof RESERVATION_STATUSES)[number];

export interface MenuItemDTO {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  category: MenuCategoryLabel;
  imageUrl: string;
  badges: string[];
  featured: boolean;
  available: boolean;
  sortOrder: number;
}

export interface ReservationDTO {
  id: string;
  confirmationCode: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string | null;
  status: ReservationStatusType;
  createdAt: string;
  updatedAt: string;
}

export type StorageSource = "postgresql" | "demo";

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: string;
  imageUrl: string;
  span?: "tall" | "wide" | "standard";
}

export interface TestimonialItem {
  id: string;
  author: string;
  origin: string;
  role: string;
  rating: number;
  quote: string;
  dateLabel: string;
}
