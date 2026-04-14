import Link from "next/link";
import HeroBanner from "@/components/HeroBanner";
import FeaturedSection from "@/components/FeaturedSection";
import CategorySection from "@/components/CategorySection";
import TrendingSection from "@/components/TrendingSection";
import Newsletter from "@/components/Newsletter";
import ProductCard from "@/components/ProductCard";
import products from "@/data/products";

export default function Home() {
  const newArrivals = products.filter((p) => p.new).slice(0, 4);

  return (
    <>
      <HeroBanner />
      <FeaturedSection />
      <TrendingSection />

      {/* New Arrivals Section */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <div className="flex justify-between items-end mb-8">
          <div>
            <p className="text-sm text-[#d32f2f] font-medium mb-1">Just In</p>
            <h2 className="text-2xl font-bold text-[#111111]">New Arrivals</h2>
          </div>
          <Link
            href="/products?category=new"
            className="text-sm font-medium underline hover:text-gray-500 transition-colors hidden sm:block"
          >
            View All
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <CategorySection />

      {/* Member Benefits */}
      <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
        <h2 className="text-2xl font-bold text-[#111111] mb-8">
          Nike Member Benefits
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#f5f5f5] rounded-lg p-8 text-center">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4"
                />
              </svg>
            </div>
            <h3 className="font-bold mb-2">Free Shipping</h3>
            <p className="text-sm text-gray-500">
              Members get free standard shipping on every order.
            </p>
          </div>
          <div className="bg-[#f5f5f5] rounded-lg p-8 text-center">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <h3 className="font-bold mb-2">Member-Only Products</h3>
            <p className="text-sm text-gray-500">
              Access exclusive products and early releases.
            </p>
          </div>
          <div className="bg-[#f5f5f5] rounded-lg p-8 text-center">
            <div className="w-12 h-12 bg-black rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-6 h-6 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
            </div>
            <h3 className="font-bold mb-2">Birthday Rewards</h3>
            <p className="text-sm text-gray-500">
              Get a special reward during your birthday month.
            </p>
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
