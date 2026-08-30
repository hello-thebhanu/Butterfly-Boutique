# Butterfly Boutique — E-Commerce Platform

> **"Handmade with Care. Made Just for You."**  
> A production-ready, mobile-first e-commerce web application for a genuine home-based handmade boutique in Andhra Pradesh, India.

---

## 🌸 Brand & Product Overview
- **Brand**: BUTTERFLY BOUTIQUE
- **Operating Base**: Andhra Pradesh, India
- **Artisan Channels**:
  - **WhatsApp**: `+91 8688697656`
  - **Instagram**: `@_.mr_s_bhanu._`
- **Initial Collections**:
  1. **Handmade Thread Bangles** (Silk thread wrap, Kundan stones, Zari filigree, South Indian festive & bridal designs, sizes 2.2 to 2.10)
  2. **Handmade Yarn Crochet Products** (Sunflower tote bags, floral bookmarks, desk planters, daisy coaster sets, berry keychains)
  3. **Custom Handmade Creations** (Bespoke bridal saree-matching sets, personalized gift hampers)

---

## ⚡ The 50% Advance Business Model (Non-Negotiable)

To protect the home studio and ensure high-touch craftsmanship without financial risk, the platform operates on a transparent 50% advance model:

```
Customer Browses & Adds to Cart
       ↓
Google Sign-in & Profile Completion (Primary + 2 Alternative Phones + AP Address)
       ↓
Customer Submits Order Request (Status: ORDER REQUESTED — No Immediate Charge)
       ↓
Artisan Reviews Customization, Material Stock & Schedule
       ↓
Artisan Confirms & Requests 50% Advance (Status: 50% ADVANCE PENDING)
       ↓
Customer Pays 50% Advance via Verified UPI QR / Card
       ↓
Payment Verified (Status: ADVANCE PAYMENT RECEIVED)
       ↓
Order Processing / Handmade in Studio (Status: ORDER PROCESSING)
       ↓
Quality Checked & Boxed (Status: READY TO SHIP)
       ↓
Dispatched via Tracked Courier (Status: SHIPPED with Tracking AWB)
       ↓
Delivered Safely to Customer (Status: DELIVERED)
```

---

## 🛠️ Technology Stack & Architecture

- **Framework**: Next.js 14 (App Router, React 18, TypeScript)
- **Styling**: Tailwind CSS with custom artisanal design tokens (`#FAF7F2` cream, `#681B2B` burgundy, `#D4AF37` gold)
- **Icons**: Lucide React
- **360° Viewer Engine**: Frame-scrubber engine supporting interactive drag/touch rotation, degree calculations ($0^\circ$ to $360^\circ$), and multi-angle fallback galleries.
- **State & Data Store**: React Context + Persistent Local/Session Storage + TypeScript Data Services.
- **Authentication**: NextAuth.js / Google OAuth architecture + Development One-Tap sign-in.
- **Location & Geocoding**: Browser Geolocation API with explicit consent modal and automatic mapping to all 26 Andhra Pradesh districts + graceful manual fallback.
- **Admin Control Center**: Protected portal (Default PIN: `8688`) with order pipeline status management, product catalog editor, custom quotes studio, and review moderation.

---

## 🚀 Running the Project Locally

### 1. Prerequisites
- Node.js `v18.x` or later (tested on `v24.17.0`)
- npm `v10.x` or later

### 2. Installation
```bash
cd "c:\projects\B_B AG"
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

---

## 🔐 Admin Control Center Access
- Navigate to `/admin`
- Enter the artisan PIN: `8688` (or `admin`)
- **Capabilities**:
  - **Orders Pipeline**: Advance statuses through the 50% advance workflow, confirm payments, assign courier tracking numbers, and initiate pre-filled WhatsApp conversations with customers.
  - **Product Catalog**: Add new handmade items, edit prices, set preparation times, toggle Ready-to-Ship vs Made-to-Order, and configure 360° viewer frame reels.
  - **Custom Creations**: Review customer design briefs and attached reference photos, set custom price quotes and crafting times, and send instant WhatsApp quotes.
  - **Review Moderation**: Approve authentic customer reviews with Andhra Pradesh verification enforcement.

---

## 💎 Authenticity & Anti-Deception Guarantees
- **Zero Fake Reviews / Ratings**: The store launches with an honest empty review state inviting real customers to review after verified delivery.
- **Zero Fake Scarcity**: Only genuine stock quantities and realistic handcrafted preparation times are displayed.
- **Transparent Pricing**: Subtotals, tracked Andhra Pradesh delivery fees (₹80), exact 50% advance required, and remaining balance due are shown before checkout.
