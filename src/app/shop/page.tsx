"use client";

import React, { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import {
  Search,
  Filter,
  Sparkles,
  SlidersHorizontal,
  X,
  RotateCcw,
  Loader2,
  Scissors,
  Feather,
} from "lucide-react";
import { Product } from "@/types";
import { getStoredProducts } from "@/lib/store";
import ProductCard from "@/components/product/ProductCard";
import ThreadMotif from "@/components/brand/ThreadMotif";
import RevealSection from "@/components/motion/RevealSection";
import RevealStagger from "@/components/motion/RevealStagger";
import RevealItem from "@/components/motion/RevealItem";

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "all";
  const initialStatus = searchParams.get("status") || "all";
  const initialQuery = searchParams.get("q") || "";

  const [products, setProducts] = useState<Product[]>([]);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedStatus, setSelectedStatus] = useState<string>(initialStatus);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "price-low" | "price-high">(
    "newest"
  );
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  useEffect(() => {
    setProducts(getStoredProducts());
  }, []);

  // Sync with URL query changes
  useEffect(() => {
    const cat = searchParams.get("category");
    if (cat) setSelectedCategory(cat);
    const q = searchParams.get("q");
    if (q) setSearchQuery(q);
  }, [searchParams]);

  // Filter & Sort Logic
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      // 1. Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = item.name.toLowerCase().includes(q);
        const matchesDesc = item.description.toLowerCase().includes(q);
        const matchesTags = item.tags.some((t) => t.toLowerCase().includes(q));
        const matchesMaterials = item.materials.some((m) =>
          m.toLowerCase().includes(q)
        );
        if (!matchesName && !matchesDesc && !matchesTags && !matchesMaterials) {
          return false;
        }
      }

      // 2. Category filter
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }

      // 3. Status filter (ready-to-ship vs made-to-order)
      if (selectedStatus !== "all" && item.status !== selectedStatus) {
        return false;
      }

      // 4. Price range filter
      if (selectedPriceRange === "under-300" && item.price >= 300) return false;
      if (
        selectedPriceRange === "300-600" &&
        (item.price < 300 || item.price > 600)
      )
        return false;
      if (
        selectedPriceRange === "600-1000" &&
        (item.price < 600 || item.price > 1000)
      )
        return false;
      if (selectedPriceRange === "above-1000" && item.price <= 1000)
        return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === "price-low") return a.price - b.price;
      if (sortBy === "price-high") return b.price - a.price;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedStatus,
    selectedPriceRange,
    sortBy,
  ]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSelectedStatus("all");
    setSelectedPriceRange("all");
    setSortBy("newest");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16 space-y-12">
      {/* Editorial Header */}
      <RevealSection variant="revealMask" delay={0.05} className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[11px] uppercase tracking-[0.2em] font-bold text-burgundy-900">
          Handmade Studio Catalog
        </span>
        <h1 className="font-serif text-3xl sm:text-5xl font-normal text-burgundy-950">
          The Craft Archive
        </h1>
        <p className="text-xs sm:text-sm text-brandText-secondary leading-relaxed font-sans">
          Discover hand-wound silk thread bangles with Kundan stone details, soft cotton yarn crochet accessories, and custom artisanal pieces.
        </p>
      </RevealSection>

      {/* Tactile Category Selector & Search Controls */}
      <RevealSection variant="revealFade" delay={0.1}>
        <div className="p-4 rounded-3xl bg-[#FAF4EC] border border-[#E8DCCB] flex flex-col md:flex-row items-center justify-between gap-4 shadow-sm">
          {/* Search input */}
          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-brandText-muted absolute left-4 top-3" />
            <input
              type="text"
              placeholder="Search by color, stone, size..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-10 py-2.5 text-xs rounded-2xl bg-white border border-[#E8DCCB] focus:outline-none focus:border-burgundy-800 text-brandText-primary font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3.5 top-3 text-brandText-muted hover:text-brandText-primary"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Tabs (Desktop & Tablet) */}
          <div className="hidden lg:flex items-center gap-2">
            {[
              { id: "all", label: "Complete Archive" },
              { id: "thread-bangles", label: "Silk Thread Bangles" },
              { id: "yarn-crochet", label: "Yarn Crochet" },
              { id: "custom-creations", label: "Bespoke Studio" },
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  selectedCategory === cat.id
                    ? "bg-burgundy-950 text-[#FFFDF9] shadow-xs"
                    : "bg-white/80 border border-[#E8DCCB] text-brandText-primary hover:border-burgundy-400"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Right Sort & Mobile Filter Trigger */}
          <div className="flex items-center justify-between w-full md:w-auto gap-3">
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-white border border-[#E8DCCB] text-xs font-semibold text-burgundy-950"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-brandText-secondary hidden sm:inline font-medium font-sans">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "newest" | "price-low" | "price-high"
                  )
                }
                className="px-3.5 py-2.5 rounded-2xl bg-white border border-[#E8DCCB] text-xs font-semibold text-burgundy-950 focus:outline-none focus:border-burgundy-800 font-sans"
              >
                <option value="newest">Featured & Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Filter Sidebar & Product Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Filter Sidebar */}
        <RevealSection variant="revealLeft" delay={0.15} className="hidden lg:block lg:col-span-3 space-y-6 bg-[#FAF4EC] border border-[#E8DCCB] p-6 rounded-3xl sticky top-28 shadow-sm">
          <div className="flex items-center justify-between pb-3 border-b border-[#E8DCCB]">
            <h4 className="font-serif text-sm font-bold text-burgundy-950 flex items-center gap-1.5">
              <Filter className="w-4 h-4 text-burgundy-900" />
              <span>Filter Catalog</span>
            </h4>
            <button
              onClick={resetFilters}
              className="text-[11px] text-burgundy-900 hover:underline flex items-center gap-1 font-medium font-sans"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          </div>

          {/* Availability Status */}
          <div className="space-y-2.5">
            <label className="text-xs font-bold uppercase tracking-wider text-burgundy-950 font-serif">
              Craft Status
            </label>
            <div className="space-y-2 text-xs text-brandText-primary font-sans">
              {[
                { id: "all", label: "All Items" },
                { id: "ready-to-ship", label: "Ready to Ship (1–2 Days)" },
                { id: "made-to-order", label: "Made to Order (Crafted on Request)" },
              ].map((status) => (
                <label
                  key={status.id}
                  className="flex items-center gap-2 cursor-pointer hover:text-burgundy-900 font-medium"
                >
                  <input
                    type="radio"
                    name="status"
                    checked={selectedStatus === status.id}
                    onChange={() => setSelectedStatus(status.id)}
                    className="accent-burgundy-800"
                  />
                  <span>{status.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className="space-y-2.5 pt-3 border-t border-[#E8DCCB]">
            <label className="text-xs font-bold uppercase tracking-wider text-burgundy-950 font-serif">
              Price Range
            </label>
            <div className="space-y-2 text-xs text-brandText-primary font-sans">
              {[
                { id: "all", label: "All Prices" },
                { id: "under-300", label: "Under ₹300" },
                { id: "300-600", label: "₹300 – ₹600" },
                { id: "600-1000", label: "₹600 – ₹1,000" },
                { id: "above-1000", label: "Above ₹1,000" },
              ].map((range) => (
                <label
                  key={range.id}
                  className="flex items-center gap-2 cursor-pointer hover:text-burgundy-900 font-medium"
                >
                  <input
                    type="radio"
                    name="priceRange"
                    checked={selectedPriceRange === range.id}
                    onChange={() => setSelectedPriceRange(range.id)}
                    className="accent-burgundy-800"
                  />
                  <span>{range.label}</span>
                </label>
              ))}
            </div>
          </div>
        </RevealSection>

        {/* Product Cards Grid with Staggered Entrance */}
        <div className="lg:col-span-9 space-y-6">
          <div className="flex items-center justify-between text-xs text-brandText-secondary font-sans">
            <span>
              Showing <strong>{filteredProducts.length}</strong> handcrafted creations
            </span>
            {(selectedCategory !== "all" ||
              selectedStatus !== "all" ||
              selectedPriceRange !== "all" ||
              searchQuery) && (
              <button
                onClick={resetFilters}
                className="text-burgundy-900 hover:underline font-semibold"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 px-4 bg-[#FAF4EC] border border-[#E8DCCB] rounded-3xl space-y-3">
              <div className="w-14 h-14 rounded-full bg-[#FAF7F2] border border-[#E8DCCB] flex items-center justify-center mx-auto text-burgundy-900">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-lg font-bold text-burgundy-950">
                No matching handmade products found
              </h3>
              <p className="text-xs text-brandText-secondary max-w-sm mx-auto leading-relaxed font-sans">
                Try adjusting your search terms or filter selections, or request a custom bespoke creation.
              </p>
              <button
                onClick={resetFilters}
                className="px-6 py-2.5 rounded-full bg-burgundy-950 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-900 transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <RevealStagger staggerDelay={0.07} delayChildren={0.05} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
              {filteredProducts.map((product) => (
                <RevealItem key={product.id} variant="up">
                  <ProductCard product={product} />
                </RevealItem>
              ))}
            </RevealStagger>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="py-28 text-center text-xs text-brandText-muted flex items-center justify-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-burgundy-900" />
          <span>Loading handcrafted archive...</span>
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
