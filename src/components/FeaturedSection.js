import Link from "next/link";
import ProductCard from "./ProductCard";
import products from "@/data/products";

export default function FeaturedSection() {
  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
      <div className="flex justify-between items-end mb-8">
        <div>
          <p className="text-sm text-gray-500 mb-1">Featured</p>
          <h2 className="text-2xl font-bold text-[#111111]">Popular Right Now</h2>
        </div>
        <Link
          href="/products"
          className="text-sm font-medium underline hover:text-gray-500 transition-colors hidden sm:block"
        >
          Shop All
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
