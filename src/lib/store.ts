import {
  Product,
  CartItem,
  Order,
  CustomCreationRequest,
  ProductReview,
  CustomerProfile,
  OrderStatus,
} from "@/types";
import { INITIAL_PRODUCTS } from "./seed-data";
import { BRAND_CONFIG } from "./constants";
import { generateOrderNumber, generateCustomRequestNumber } from "./utils";

// LocalStorage keys
const STORAGE_KEYS = {
  PRODUCTS: "bb_products_v2",
  CART: "bb_cart_v2",
  PROFILE: "bb_profile_v2",
  ORDERS: "bb_orders_v2",
  CUSTOM_ORDERS: "bb_custom_orders_v2",
  REVIEWS: "bb_reviews_v2",
  ADMIN_AUTH: "bb_admin_auth_v2",
};

// Safe helper for SSR / Client
function isClient(): boolean {
  return typeof window !== "undefined";
}

export function getStoredProducts(): Product[] {
  if (!isClient()) return INITIAL_PRODUCTS;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRODUCTS);
    if (!data) {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error("Error reading stored products:", e);
    return INITIAL_PRODUCTS;
  }
}

export function saveProducts(products: Product[]): void {
  if (!isClient()) return;
  localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

export function getProductBySlug(slug: string): Product | undefined {
  const products = getStoredProducts();
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  const products = getStoredProducts();
  return products.find((p) => p.id === id);
}

// ----------------------------------------------------
// CART STORE
// ----------------------------------------------------
export function getStoredCart(): CartItem[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CART);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("Error reading cart:", e);
    return [];
  }
}

export function saveCart(items: CartItem[]): void {
  if (!isClient()) return;
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
}

export function calculateCartSummary(
  items: CartItem[],
  state: string = "Andhra Pradesh"
) {
  const subtotal = items.reduce(
    (acc, item) => acc + item.unitPrice * item.quantity,
    0
  );
  const deliveryFee =
    items.length === 0
      ? 0
      : state.toLowerCase().includes("andhra")
      ? BRAND_CONFIG.deliveryFeeAndhraPradesh
      : BRAND_CONFIG.deliveryFeeRestOfIndia;
  const total = subtotal + deliveryFee;
  const advanceRequired = Math.round(total * 0.5);
  const remainingAmount = total - advanceRequired;

  return {
    itemCount: items.reduce((acc, item) => acc + item.quantity, 0),
    subtotal,
    deliveryFee,
    total,
    advanceRequired,
    remainingAmount,
  };
}

// ----------------------------------------------------
// USER PROFILE / AUTH
// ----------------------------------------------------
export function getStoredProfile(): CustomerProfile | null {
  if (!isClient()) return null;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return data ? JSON.parse(data) : null;
  } catch {
    return null;
  }
}

export function saveStoredProfile(profile: CustomerProfile | null): void {
  if (!isClient()) return;
  if (profile) {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  } else {
    localStorage.removeItem(STORAGE_KEYS.PROFILE);
  }
}

// ----------------------------------------------------
// ORDERS
// ----------------------------------------------------
export function getStoredOrders(): Order[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStoredOrders(orders: Order[]): void {
  if (!isClient()) return;
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

export function getOrderById(id: string): Order | undefined {
  const orders = getStoredOrders();
  return orders.find((o) => o.id === id || o.orderNumber === id);
}

export function createOrderFromCart(
  cartItems: CartItem[],
  profile: CustomerProfile,
  adminNotes?: string
): Order {
  const summary = calculateCartSummary(
    cartItems,
    profile.address?.state || "Andhra Pradesh"
  );
  const orderNumber = generateOrderNumber();
  const orderId = `ord_${Date.now()}`;
  const now = new Date().toISOString();

  const newOrder: Order = {
    id: orderId,
    orderNumber,
    customerId: profile.id,
    customerName: profile.fullName,
    customerEmail: profile.email,
    primaryPhone: profile.primaryPhone,
    alternativePhone1: profile.alternativePhone1,
    alternativePhone2: profile.alternativePhone2,
    deliveryAddress: profile.address || {
      houseFlat: "",
      street: "",
      area: "",
      cityTownVillage: "",
      district: "Visakhapatnam",
      state: "Andhra Pradesh",
      pincode: "530001",
    },
    items: cartItems.map((item) => ({
      productId: item.productId,
      productName: item.product.name,
      productImage: item.product.images[0] || "",
      category: item.product.category,
      size: item.selectedSize,
      color: item.selectedColor,
      customizationText: item.customizationText,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      subtotal: item.unitPrice * item.quantity,
      status: item.product.status,
      preparationDays: item.product.preparationDays,
    })),
    payment: {
      totalAmount: summary.total,
      productSubtotal: summary.subtotal,
      deliveryCharge: summary.deliveryFee,
      advanceAmountRequired: summary.advanceRequired,
      remainingAmount: summary.remainingAmount,
      advancePaid: false,
    },
    status: "ORDER REQUESTED",
    statusHistory: [
      {
        status: "ORDER REQUESTED",
        timestamp: now,
        note: "Customer submitted order request. Awaiting artisan review.",
      },
    ],
    adminNotes,
    createdAt: now,
    updatedAt: now,
  };

  const existingOrders = getStoredOrders();
  saveStoredOrders([newOrder, ...existingOrders]);
  saveCart([]); // clear cart
  return newOrder;
}

export function updateOrderStatus(
  orderId: string,
  newStatus: OrderStatus,
  note?: string,
  extraUpdates?: Partial<Order>
): Order | null {
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.id === orderId || o.orderNumber === orderId);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const current = orders[index];

  const updated: Order = {
    ...current,
    ...extraUpdates,
    status: newStatus,
    updatedAt: now,
    statusHistory: [
      ...current.statusHistory,
      {
        status: newStatus,
        timestamp: now,
        note: note || `Status updated to ${newStatus}`,
      },
    ],
  };

  orders[index] = updated;
  saveStoredOrders(orders);
  return updated;
}

export function recordAdvancePayment(
  orderId: string,
  transactionId: string,
  method: "UPI" | "Card" | "NetBanking" | "Manual Verified" = "UPI"
): Order | null {
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.id === orderId || o.orderNumber === orderId);
  if (index === -1) return null;

  const now = new Date().toISOString();
  const current = orders[index];

  const updated: Order = {
    ...current,
    payment: {
      ...current.payment,
      advancePaid: true,
      advancePaymentDate: now,
      advanceTransactionId: transactionId,
      advancePaymentMethod: method,
    },
    status: "ADVANCE PAYMENT RECEIVED",
    updatedAt: now,
    statusHistory: [
      ...current.statusHistory,
      {
        status: "ADVANCE PAYMENT RECEIVED",
        timestamp: now,
        note: `50% Advance (₹${current.payment.advanceAmountRequired}) verified via ${method} (Ref: ${transactionId}). Order queued for crafting!`,
      },
    ],
  };

  orders[index] = updated;
  saveStoredOrders(orders);
  return updated;
}

// ----------------------------------------------------
// CUSTOM ORDERS
// ----------------------------------------------------
export function getStoredCustomOrders(): CustomCreationRequest[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_ORDERS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStoredCustomOrders(requests: CustomCreationRequest[]): void {
  if (!isClient()) return;
  localStorage.setItem(STORAGE_KEYS.CUSTOM_ORDERS, JSON.stringify(requests));
}

export function createCustomOrderRequest(
  request: Omit<CustomCreationRequest, "id" | "requestNumber" | "status" | "createdAt">
): CustomCreationRequest {
  const newReq: CustomCreationRequest = {
    ...request,
    id: `cust_${Date.now()}`,
    requestNumber: generateCustomRequestNumber(),
    status: "REQUESTED",
    createdAt: new Date().toISOString(),
  };

  const existing = getStoredCustomOrders();
  saveStoredCustomOrders([newReq, ...existing]);
  return newReq;
}

// ----------------------------------------------------
// REVIEWS (Strict Launch Compliance - No Fake Reviews)
// ----------------------------------------------------
export function getStoredReviews(): ProductReview[] {
  if (!isClient()) return [];
  try {
    const data = localStorage.getItem(STORAGE_KEYS.REVIEWS);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveStoredReviews(reviews: ProductReview[]): void {
  if (!isClient()) return;
  localStorage.setItem(STORAGE_KEYS.REVIEWS, JSON.stringify(reviews));
}

export function getApprovedReviewsForProduct(productId: string): ProductReview[] {
  const reviews = getStoredReviews();
  return reviews.filter((r) => r.productId === productId && r.isApprovedByAdmin);
}

export function addCustomerReview(
  reviewData: Omit<ProductReview, "id" | "reviewDate" | "isApprovedByAdmin">
): ProductReview {
  const newReview: ProductReview = {
    ...reviewData,
    id: `rev_${Date.now()}`,
    reviewDate: new Date().toISOString(),
    // Enforce business rule: Andhra Pradesh customers only
    isAndhraPradeshVerified: reviewData.customerState
      .toLowerCase()
      .includes("andhra"),
    isApprovedByAdmin: true, // In production, can be set to false for admin approval
  };

  const existing = getStoredReviews();
  saveStoredReviews([newReview, ...existing]);
  return newReview;
}
