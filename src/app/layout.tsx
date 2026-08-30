import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { CartProvider } from "@/context/CartContext";
import { ToastProvider } from "@/context/ToastContext";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { BRAND_CONFIG } from "@/lib/constants";
import { SpeedInsights } from "@vercel/speed-insights/next";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Butterfly Boutique | Handmade Thread Bangles & Yarn Crochet",
  description:
    "Handmade with Care. Made Just for You. Discover exquisite handmade silk thread bangles, yarn crochet creations, and bespoke gifts handcrafted from our home studio in Andhra Pradesh.",
  keywords: [
    "handmade thread bangles",
    "silk thread bangles",
    "yarn crochet",
    "crochet tote bag",
    "sunflower crochet",
    "custom bridal bangles",
    "Andhra Pradesh handmade boutique",
    "Butterfly Boutique",
  ],
  openGraph: {
    title: "Butterfly Boutique | Handmade Thread Bangles & Yarn Crochet",
    description:
      "Handcrafted silk thread bangles, yarn crochet creations, and custom artisanal designs made with care in Andhra Pradesh.",
    url: "https://butterflyboutique.in",
    siteName: "Butterfly Boutique",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${jakarta.variable}`}>
      <body className="min-h-screen flex flex-col justify-between bg-canvas text-brandText-primary selection:bg-burgundy-900 selection:text-[#FFFDF9]">
        <ToastProvider>
          <AuthProvider>
            <CartProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
              <CartDrawer />
            </CartProvider>
          </AuthProvider>
        </ToastProvider>
        <SpeedInsights />
      </body>
    </html>
  );
}
