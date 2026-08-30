export type ProductCategory = 'thread-bangles' | 'yarn-crochet' | 'custom-creations';

export type ProductStatus = 'ready-to-ship' | 'made-to-order';

export interface ProductVariant {
  id: string;
  name: string; // e.g. "Size 2.4 - Ruby Red"
  size?: string; // e.g. "2.4", "2.6", "2.8", "Standard"
  color?: string; // e.g. "Crimson Red", "Forest Green", "Sunflower Yellow"
  priceOffset?: number; // extra price if any
  stock?: number; // for ready-to-ship products
  sku?: string;
}

export interface Product360Assets {
  enabled: boolean;
  type: 'frame-sequence' | '3d-model' | 'multi-angle-fallback';
  frames?: string[]; // Array of image URLs for rotating frames (e.g. 24 or 36 angles)
  modelUrl?: string; // Future .glb or .gltf model URL
  fallbackAngles?: { angle: string; url: string; label: string }[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  categoryName: string;
  description: string;
  storyNotes?: string;
  materials: string[];
  price: number;
  originalPrice?: number;
  status: ProductStatus;
  preparationDays: number; // e.g. 1-2 for ready-to-ship, 3-6 for made-to-order
  images: string[];
  viewer360: Product360Assets;
  availableSizes: string[];
  availableColors: { name: string; hex: string }[];
  customizationAvailable: boolean;
  customizationGuidelines?: string;
  tags: string[];
  sku: string;
  featured?: boolean;
  isPopular?: boolean;
  readyToShipQuantity?: number;
  createdAt: string;
}

export interface CartItem {
  id: string; // unique item id in cart
  productId: string;
  product: Product;
  selectedVariant?: ProductVariant;
  selectedSize: string;
  selectedColor: string;
  customizationText?: string;
  quantity: number;
  unitPrice: number;
}

export type OrderStatus =
  | 'ORDER REQUESTED'
  | 'ADMIN REVIEW'
  | 'ADMIN CONFIRMED'
  | '50% ADVANCE PENDING'
  | 'ADVANCE PAYMENT RECEIVED'
  | 'ORDER PROCESSING'
  | 'READY TO SHIP'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED'
  | 'REJECTED'
  | 'PAYMENT FAILED';

export interface CustomerAddress {
  houseFlat: string;
  street: string;
  area: string;
  cityTownVillage: string;
  district: string;
  state: string; // e.g. "Andhra Pradesh"
  pincode: string;
  landmark?: string;
  coordinates?: { lat: number; lng: number };
}

export interface CustomerProfile {
  id: string;
  email: string;
  fullName: string;
  avatarUrl?: string;
  primaryPhone: string;
  alternativePhone1?: string;
  alternativePhone2?: string;
  address?: CustomerAddress;
}

export interface OrderPaymentDetails {
  totalAmount: number;
  productSubtotal: number;
  deliveryCharge: number;
  advanceAmountRequired: number; // exactly 50% of total
  remainingAmount: number; // remaining 50%
  advancePaid: boolean;
  advancePaymentDate?: string;
  advanceTransactionId?: string;
  advancePaymentMethod?: 'UPI' | 'Card' | 'NetBanking' | 'Manual Verified';
  remainingPaid?: boolean;
  remainingPaymentDate?: string;
}

export interface OrderItem {
  productId: string;
  productName: string;
  productImage: string;
  category: ProductCategory;
  size: string;
  color: string;
  customizationText?: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
  status: ProductStatus;
  preparationDays: number;
}

export interface Order {
  id: string;
  orderNumber: string; // e.g. "BB-2026-0812"
  customerId: string;
  customerName: string;
  customerEmail: string;
  primaryPhone: string;
  alternativePhone1?: string;
  alternativePhone2?: string;
  deliveryAddress: CustomerAddress;
  items: OrderItem[];
  payment: OrderPaymentDetails;
  status: OrderStatus;
  statusHistory: {
    status: OrderStatus;
    timestamp: string;
    note?: string;
  }[];
  adminNotes?: string;
  estimatedDispatchDate?: string;
  shippingCarrier?: string;
  trackingNumber?: string;
  trackingUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomCreationRequest {
  id: string;
  requestNumber: string; // e.g. "CR-2026-04"
  customerName: string;
  customerEmail: string;
  primaryPhone: string;
  alternativePhone?: string;
  productType: 'bangle-set' | 'crochet-custom' | 'gift-hamper' | 'bridal-ensemble' | 'other';
  desiredDesign: string;
  preferredColorPalette: string;
  sizeRequirements: string;
  quantity: number;
  personalizationNotes: string;
  referenceImages: string[];
  preferredDeadline?: string;
  deliveryDistrict: string;
  deliveryState: string;
  status: 'REQUESTED' | 'UNDER REVIEW' | 'PRICE QUOTED' | 'CUSTOMER APPROVED' | 'ADVANCE PAID' | 'IN PRODUCTION' | 'COMPLETED' | 'CANCELLED';
  quotedPrice?: number;
  advanceRequired?: number;
  estimatedDays?: number;
  adminResponseNote?: string;
  createdAt: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  productName: string;
  orderId: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerDistrict: string;
  customerState: string; // must be Andhra Pradesh
  isAndhraPradeshVerified: boolean;
  isVerifiedPurchase: boolean;
  rating: number; // 1 to 5
  reviewText: string;
  reviewDate: string;
  photoUrl?: string;
  isApprovedByAdmin: boolean;
  isAnonymous?: boolean;
}
