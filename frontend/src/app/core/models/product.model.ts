export interface ProductReview {
  user: string | { _id: string; name: string } | null;
  rating: number;
  review: string;
  createdAt?: string;
}

export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  stock: number;
  category: string | { _id: string; name: string; description?: string };
  images: string[];
  averageRating: number;
  ratings: ProductReview[];
  isActive: boolean;
  createdAt: string;
}
