"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ShoppingBag,
  Plus,
  Edit2,
  Trash2,
  Rotate3d,
  Sparkles,
  Check,
  X,
  Clock,
  ArrowRight,
} from "lucide-react";
import { Product, ProductCategory, ProductStatus } from "@/types";
import { getStoredProducts, saveProducts } from "@/lib/store";
import { formatPrice } from "@/lib/utils";
import { useToast } from "@/context/ToastContext";
import PrepTimeBadge from "@/components/product/PrepTimeBadge";

export default function AdminProductsPage() {
  const { showToast } = useToast();
  const [products, setProducts] = useState<Product[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);

  // Form States
  const [name, setName] = useState("");
  const [category, setCategory] = useState<ProductCategory>("thread-bangles");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState<number>(499);
  const [originalPrice, setOriginalPrice] = useState<number>(599);
  const [status, setStatus] = useState<ProductStatus>("made-to-order");
  const [preparationDays, setPreparationDays] = useState<number>(4);
  const [imageUrl, setImageUrl] = useState("");
  const [materials, setMaterials] = useState("Silk Thread, Kundan Stones, Metal Core");
  const [sizes, setSizes] = useState("2.2, 2.4, 2.6, 2.8, 2.10");
  const [enable360, setEnable360] = useState(true);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    setProducts(getStoredProducts());
  };

  const handleOpenAdd = () => {
    setEditingProductId(null);
    setName("");
    setCategory("thread-bangles");
    setDescription("");
    setPrice(499);
    setOriginalPrice(599);
    setStatus("made-to-order");
    setPreparationDays(4);
    setImageUrl(
      "https://images.unsplash.com/photo-1611591475836-81534a66a7b3?auto=format&fit=crop&w=1000&q=80"
    );
    setMaterials("Silk Thread, Kundan Stones, Metal Core");
    setSizes("2.2, 2.4, 2.6, 2.8, 2.10");
    setEnable360(true);
    setIsEditing(true);
  };

  const handleOpenEdit = (p: Product) => {
    setEditingProductId(p.id);
    setName(p.name);
    setCategory(p.category);
    setDescription(p.description);
    setPrice(p.price);
    setOriginalPrice(p.originalPrice || p.price);
    setStatus(p.status);
    setPreparationDays(p.preparationDays);
    setImageUrl(p.images[0] || "");
    setMaterials(p.materials.join(", "));
    setSizes(p.availableSizes.join(", "));
    setEnable360(p.viewer360?.enabled || false);
    setIsEditing(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    const materialsArray = materials
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const sizesArray = sizes
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    const categoryNames: Record<ProductCategory, string> = {
      "thread-bangles": "Thread Bangles",
      "yarn-crochet": "Yarn Crochet",
      "custom-creations": "Custom Creations",
    };

    if (editingProductId) {
      // Update existing
      const updatedList = products.map((p) => {
        if (p.id === editingProductId) {
          return {
            ...p,
            name: name.trim(),
            category,
            categoryName: categoryNames[category],
            description: description.trim(),
            price,
            originalPrice,
            status,
            preparationDays,
            materials: materialsArray,
            availableSizes: sizesArray,
            images: [imageUrl, ...p.images.slice(1)],
            viewer360: {
              ...p.viewer360,
              enabled: enable360,
            },
          };
        }
        return p;
      });
      saveProducts(updatedList);
      setProducts(updatedList);
      showToast("Product Updated", `${name} modified successfully.`, "success");
    } else {
      // Add new
      const slug = name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      const newProd: Product = {
        id: `prod_${Date.now()}`,
        slug: `${slug}-${Math.floor(100 + Math.random() * 900)}`,
        name: name.trim(),
        category,
        categoryName: categoryNames[category],
        description: description.trim(),
        materials: materialsArray,
        price,
        originalPrice,
        status,
        preparationDays,
        images: [
          imageUrl,
          "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1000&q=80",
        ],
        viewer360: {
          enabled: enable360,
          type: "frame-sequence",
          frames: [imageUrl, imageUrl],
          fallbackAngles: [
            { angle: "front", label: "Front View", url: imageUrl },
          ],
        },
        availableSizes: sizesArray,
        availableColors: [
          { name: "Deep Wine / Burgundy", hex: "#681B2B" },
          { name: "Gold", hex: "#D4AF37" },
        ],
        customizationAvailable: true,
        tags: ["handmade", category],
        sku: `BB-${category.slice(0, 2).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
        featured: true,
        createdAt: new Date().toISOString(),
      };

      const updatedList = [newProd, ...products];
      saveProducts(updatedList);
      setProducts(updatedList);
      showToast("Product Created", `${name} added to catalog.`, "success");
    }

    setIsEditing(false);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this product from the store?")) {
      const updatedList = products.filter((p) => p.id !== id);
      saveProducts(updatedList);
      setProducts(updatedList);
      showToast("Product Removed", "Item archived from catalog.", "info");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-brandBorder">
        <div>
          <div className="flex items-center gap-2 text-xs text-brandText-secondary">
            <Link href="/admin" className="hover:text-burgundy-900 underline">
              Admin
            </Link>
            <span>/</span>
            <span className="font-bold text-burgundy-950">Products</span>
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold text-burgundy-950 mt-1">
            Product Catalog Manager
          </h1>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800 transition shadow-sm"
        >
          <Plus className="w-4 h-4 text-gold-400" />
          <span>Add New Product</span>
        </button>
      </div>

      {/* Editor Modal / Drawer */}
      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-brandText-primary/60 backdrop-blur-sm"
            onClick={() => setIsEditing(false)}
          />
          <div className="relative w-full max-w-2xl bg-surface rounded-2xl border border-brandBorder shadow-modal p-6 sm:p-8 z-10 space-y-5 animate-slide-up max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-brandBorder">
              <h3 className="font-serif text-lg font-bold text-burgundy-950">
                {editingProductId ? "Edit Product" : "Add Handcrafted Product"}
              </h3>
              <button
                onClick={() => setIsEditing(false)}
                className="p-1 text-brandText-muted hover:text-burgundy-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Royal Kundan Silk Thread Bangle Pair"
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Category *
                  </label>
                  <select
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as ProductCategory)
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  >
                    <option value="thread-bangles">Handmade Thread Bangles</option>
                    <option value="yarn-crochet">Handmade Yarn Crochet</option>
                    <option value="custom-creations">Custom Creations</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Status / Inventory Type *
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as ProductStatus)}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  >
                    <option value="ready-to-ship">Ready to Ship (In Stock)</option>
                    <option value="made-to-order">Made to Order (Crafted on Request)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Selling Price (₹) *
                  </label>
                  <input
                    type="number"
                    required
                    min={50}
                    value={price}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder font-sans focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Preparation Days
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={30}
                    value={preparationDays}
                    onChange={(e) => setPreparationDays(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Image URL (High-Resolution Photo)
                  </label>
                  <input
                    type="url"
                    required
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800 font-mono"
                  />
                </div>

                <div className="sm:col-span-2 space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Description *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Materials (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={materials}
                    onChange={(e) => setMaterials(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-semibold text-brandText-primary">
                    Available Sizes (Comma Separated)
                  </label>
                  <input
                    type="text"
                    value={sizes}
                    onChange={(e) => setSizes(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-canvas border border-brandBorder focus:outline-none focus:border-burgundy-800"
                  />
                </div>

                <div className="sm:col-span-2 flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="enable360"
                    checked={enable360}
                    onChange={(e) => setEnable360(e.target.checked)}
                    className="accent-burgundy-800 w-4 h-4 cursor-pointer"
                  />
                  <label
                    htmlFor="enable360"
                    className="cursor-pointer font-semibold text-brandText-primary flex items-center gap-1.5"
                  >
                    <Rotate3d className="w-4 h-4 text-gold-700" />
                    <span>Enable 360° / Multi-Angle Viewer on Product Page</span>
                  </label>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-brandBorder">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-4 py-2 rounded-xl border border-brandBorder text-xs font-medium hover:bg-canvas"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-burgundy-900 text-[#FFFDF9] text-xs font-semibold hover:bg-burgundy-800"
                >
                  Save Product
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-surface rounded-2xl border border-brandBorder shadow-subtle overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-brandText-primary">
            <thead className="bg-canvas border-b border-brandBorder text-[11px] font-bold text-burgundy-950 uppercase tracking-wider">
              <tr>
                <th className="py-3.5 px-4">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Price</th>
                <th className="py-3.5 px-4">Status & Prep</th>
                <th className="py-3.5 px-4">360° Viewer</th>
                <th className="py-3.5 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brandBorder">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-canvas/60 transition">
                  <td className="py-3.5 px-4 flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-canvas border border-brandBorder shrink-0">
                      <Image
                        src={product.images[0] || "/placeholder.jpg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <span className="font-serif font-bold text-burgundy-950 block">
                        {product.name}
                      </span>
                      <span className="text-[10px] text-brandText-muted font-mono">
                        {product.sku}
                      </span>
                    </div>
                  </td>

                  <td className="py-3.5 px-4 font-medium text-brandText-secondary">
                    {product.categoryName}
                  </td>

                  <td className="py-3.5 px-4 font-bold font-sans text-burgundy-900">
                    {formatPrice(product.price)}
                  </td>

                  <td className="py-3.5 px-4">
                    <PrepTimeBadge
                      status={product.status}
                      preparationDays={product.preparationDays}
                    />
                  </td>

                  <td className="py-3.5 px-4">
                    {product.viewer360?.enabled ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <Rotate3d className="w-3 h-3 text-gold-600" />
                        <span>Enabled</span>
                      </span>
                    ) : (
                      <span className="text-[11px] text-brandText-muted">Disabled</span>
                    )}
                  </td>

                  <td className="py-3.5 px-4 text-right space-x-2">
                    <button
                      onClick={() => handleOpenEdit(product)}
                      className="p-1.5 rounded-lg border border-brandBorder text-brandText-secondary hover:text-burgundy-900 hover:bg-canvas transition"
                      title="Edit Product"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="p-1.5 rounded-lg border border-brandBorder text-brandText-secondary hover:text-rose-700 hover:bg-rose-50 transition"
                      title="Delete Product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
