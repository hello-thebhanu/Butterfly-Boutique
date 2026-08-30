export const BRAND_CONFIG = {
  name: 'BUTTERFLY BOUTIQUE',
  tagline: 'Handmade with Care. Made Just for You.',
  locationDisplay: 'Andhra Pradesh, India',
  phone: '+91 8688697656',
  whatsappNumber: '918688697656',
  whatsappDisplay: '+91 8688697656',
  instagramHandle: '@_.mr_s_bhanu._',
  instagramUrl: 'https://instagram.com/_.mr_s_bhanu._',
  email: 'contact@butterflyboutique.in',
  deliveryFeeAndhraPradesh: 80, // Reasonable standard tracked delivery within AP
  deliveryFeeRestOfIndia: 120,
  advancePercentage: 50, // Strict 50% advance model
};

// All 26 recognized districts of Andhra Pradesh
export const ANDHRA_PRADESH_DISTRICTS = [
  'Alluri Sitharama Raju',
  'Anakapalli',
  'Ananthapuramu',
  'Annamayya',
  'Bapatla',
  'Chittoor',
  'Dr. B.R. Ambedkar Konaseema',
  'East Godavari',
  'Eluru',
  'Guntur',
  'Kakinada',
  'Krishna',
  'Kurnool',
  'Nandyal',
  'NTR',
  'Palnadu',
  'Parvathipuram Manyam',
  'Prakasam',
  'Srikakulam',
  'Sri Potti Sriramulu Nellore',
  'Sri Sathya Sai',
  'Tirupati',
  'Visakhapatnam',
  'Vizianagaram',
  'West Godavari',
  'YSR Kadapa',
] as const;

export const STANDARD_BANGLE_SIZES = [
  { size: '2.2', label: '2.2 (Extra Small - 2.12 in / 54mm)', innerDiameter: '54 mm' },
  { size: '2.4', label: '2.4 (Small - 2.25 in / 57mm)', innerDiameter: '57 mm' },
  { size: '2.6', label: '2.6 (Medium - 2.37 in / 60mm)', innerDiameter: '60 mm' },
  { size: '2.8', label: '2.8 (Large - 2.50 in / 64mm)', innerDiameter: '64 mm' },
  { size: '2.10', label: '2.10 (Extra Large - 2.62 in / 67mm)', innerDiameter: '67 mm' },
] as const;

export const ORDER_STATUS_DETAILS: Record<
  string,
  { label: string; description: string; badgeColor: string; stepIndex: number }
> = {
  'ORDER REQUESTED': {
    label: 'Order Requested',
    description: 'We have received your order request. Our artisan will review customization & availability.',
    badgeColor: 'bg-amber-50 text-amber-800 border-amber-200',
    stepIndex: 1,
  },
  'ADMIN REVIEW': {
    label: 'Under Review',
    description: 'Artisan is reviewing the preparation schedule & order details.',
    badgeColor: 'bg-blue-50 text-blue-800 border-blue-200',
    stepIndex: 2,
  },
  'ADMIN CONFIRMED': {
    label: 'Order Accepted',
    description: 'Order confirmed! Please proceed with the 50% advance to start crafting.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    stepIndex: 3,
  },
  '50% ADVANCE PENDING': {
    label: '50% Advance Pending',
    description: 'Awaiting your 50% advance payment to allocate materials & schedule crafting.',
    badgeColor: 'bg-orange-50 text-orange-800 border-orange-200',
    stepIndex: 3,
  },
  'ADVANCE PAYMENT RECEIVED': {
    label: 'Advance Payment Received',
    description: '50% advance confirmed! Your order is queued for crafting in our studio.',
    badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    stepIndex: 4,
  },
  'ORDER PROCESSING': {
    label: 'Handmade in Progress',
    description: 'Our artisan is handcrafting your item with delicate care.',
    badgeColor: 'bg-purple-50 text-purple-800 border-purple-200',
    stepIndex: 5,
  },
  'READY TO SHIP': {
    label: 'Ready to Ship',
    description: 'Your handcrafted pieces are polished, quality-checked, and safely boxed.',
    badgeColor: 'bg-teal-50 text-teal-800 border-teal-200',
    stepIndex: 6,
  },
  'SHIPPED': {
    label: 'Dispatched / In Transit',
    description: 'Your package is on its way via reliable courier. Tracking details provided.',
    badgeColor: 'bg-indigo-50 text-indigo-800 border-indigo-200',
    stepIndex: 7,
  },
  'DELIVERED': {
    label: 'Delivered',
    description: 'Delivered safely to your hands! We hope you love your handmade creations.',
    badgeColor: 'bg-green-100 text-green-900 border-green-300',
    stepIndex: 8,
  },
  'CANCELLED': {
    label: 'Cancelled',
    description: 'This order has been cancelled.',
    badgeColor: 'bg-stone-100 text-stone-700 border-stone-300',
    stepIndex: 0,
  },
  'REJECTED': {
    label: 'Declined / Unavailable',
    description: 'Unfortunately we could not fulfill this request at this time.',
    badgeColor: 'bg-rose-50 text-rose-800 border-rose-200',
    stepIndex: 0,
  },
  'PAYMENT FAILED': {
    label: 'Payment Failed',
    description: 'Payment verification was unsuccessful. Please retry or contact us.',
    badgeColor: 'bg-red-50 text-red-800 border-red-200',
    stepIndex: 0,
  },
};
