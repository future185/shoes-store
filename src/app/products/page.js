"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

function FilterOptions({ filters, setFilters }) {
  const categoryOptions = [
    { value: "", label: "All" },
    { value: "men", label: "Men" },
    { value: "women", label: "Women" },
  ];

  const typeOptions = [
    { value: "", label: "All" },
    { value: "lifestyle", label: "Lifestyle" },
    { value: "running", label: "Running" },
    { value: "training", label: "Training" },
    { value: "jordan", label: "Jordan" },
    { value: "skateboarding", label: "Skateboarding" },
  ];

  const priceOptions = [
    { value: "", label: "All" },
    { value: "0-100", label: "Under $100" },
    { value: "100-150", label: "$100 - $150" },
    { value: "150-200", label: "$150 - $200" },
    { value: "200+", label: "Over $200" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-bold mb-3">Gender</h3>
        <div className="space-y-2">
          {categoryOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="category"
                checked={filters.category === opt.value}
                onChange={() => setFilters({ ...filters, category: opt.value })}
                className="accent-black"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold mb-3">Sport</h3>
        <div className="space-y-2">
          {typeOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="type"
                checked={filters.type === opt.value}
                onChange={() => setFilters({ ...filters, type: opt.value })}
                className="accent-black"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-bold mb-3">Shop By Price</h3>
        <div className="space-y-2">
          {priceOptions.map((opt) => (
            <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="radio"
                name="price"
                checked={filters.price === opt.value}
                onChange={() => setFilters({ ...filters, price: opt.value })}
                className="accent-black"
              />
              {opt.label}
            </label>
          ))}
        </div>
      </div>

      <div>
        <label className="flex items-center gap-2 text-sm cursor-pointer">
          <input
            type="checkbox"
            checked={filters.onSale}
            onChange={() => setFilters({ ...filters, onSale: !filters.onSale })}
            className="accent-black"
          />
          On Sale
        </label>
      </div>
    </div>
  );
}

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "";
  const initialType = searchParams.get("type") || "";

  const [filters, setFilters] = useState({
    category: initialCategory === "new" ? "" : initialCategory,
    type: initialType,
    price: "",
    sort: "featured",
    onSale: false,
    newOnly: initialCategory === "new",
  });

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.category) {
      result = result.filter((p) => p.category === filters.category);
    }
    if (filters.type) {
      result = result.filter((p) => p.type === filters.type);
    }
    if (filters.newOnly) {
      result = result.filter((p) => p.new);
    }
    if (filters.onSale) {
      result = result.filter((p) => p.originalPrice !== null);
    }
    if (filters.price) {
      if (filters.price === "200+") {
        result = result.filter((p) => p.price >= 200);
      } else {
        const [min, max] = filters.price.split("-").map(Number);
        result = result.filter((p) => p.price >= min && p.price <= max);
      }
    }

    switch (filters.sort) {
      case "newest":
        result = result.filter((p) => p.new).concat(result.filter((p) => !p.new));
        break;
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [filters]);

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
      <nav className="text-xs text-gray-500 mb-6">
        <Link href="/" className="hover:text-black">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">All Shoes</span>
      </nav>

      <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-200">
        <h1 className="text-2xl font-bold">All Shoes ({filteredProducts.length})</h1>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
            className="lg:hidden flex items-center gap-2 text-sm font-medium"
          >
            Filters
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
            </svg>
          </button>
          <select
            value={filters.sort}
            onChange={(e) => setFilters({ ...filters, sort: e.target.value })}
            className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      {mobileFiltersOpen && (
        <div className="lg:hidden mb-6 p-4 bg-gray-50 rounded-lg">
          <FilterOptions filters={filters} setFilters={setFilters} />
        </div>
      )}

      <div className="flex gap-8">
        <aside className="hidden lg:block w-56 flex-shrink-0">
          <FilterOptions filters={filters} setFilters={setFilters} />
        </aside>

        <div className="flex-1">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-lg font-medium text-gray-500 mb-4">No products found</p>
              <button
                onClick={() =>
                  setFilters({ category: "", type: "", price: "", sort: "featured", onSale: false, newOnly: false })
                }
                className="text-sm underline hover:text-gray-700"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-200 rounded w-48 mb-8" />
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-square bg-gray-200 rounded-lg" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                  <div className="h-4 bg-gray-200 rounded w-1/2" />
                </div>
              ))}
            </div>
          </div>
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
