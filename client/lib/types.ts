// Product Types
export interface ProductReview {
  id: string;
  userName: string;
  email: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  helpful: number;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  slug: string;
  description: string;
  shortDescription: string;
  category: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  image: string;
  images: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  reviews: ProductReview[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  metaTags: {
    title: string;
    description: string;
    keywords: string[];
  };
  status: "Active" | "Inactive" | "Out of Stock";
  isFeatured: boolean;
  isRecommended: boolean;
  isNew: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface HomepageConfig {
  title: string;
  subtitle: string;
  heroImage: string;
  showFeaturedSection: boolean;
  showRecommendedSection: boolean;
  showLatestSection: boolean;
  showBestSellersSection: boolean;
  featuredProductIds: string[];
  recommendedProductIds: string[];
  latestProductCount: number;
  bestSellersProductCount: number;
}

export interface WebsiteSectionDisplay {
  name: string;
  type: "featured" | "recommended" | "latest" | "bestsellers";
  title: string;
  description: string;
  enabled: boolean;
  productCount: number;
}

export interface CartItem {
  productId: string;
  quantity: number;
  price: number;
}

export interface OrderItem {
  productId: string;
  productName: string;
  quantity: number;
  price: number;
  total: number;
}

export interface Order {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  tax: number;
  shipping: number;
  discount: number;
  total: number;
  status: "Pending" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
  paymentStatus: "Unpaid" | "Paid" | "Refunded";
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  joinDate: string;
  status: "Active" | "Inactive";
  orders: Order[];
}
