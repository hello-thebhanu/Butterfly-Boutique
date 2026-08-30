import { MetadataRoute } from "next";
import { INITIAL_PRODUCTS } from "@/lib/seed-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://butterflyboutique.in";

  const staticRoutes = [
    "",
    "/shop",
    "/custom-creations",
    "/about",
    "/contact",
    "/cart",
    "/checkout",
    "/orders",
    "/profile",
    "/policies/advance-payment",
    "/policies/shipping",
    "/policies/custom-orders",
    "/policies/cancellation",
    "/policies/privacy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const productRoutes = INITIAL_PRODUCTS.map((p) => ({
    url: `${baseUrl}/shop/${p.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily" as const,
    priority: 0.9,
  }));

  return [...staticRoutes, ...productRoutes];
}
