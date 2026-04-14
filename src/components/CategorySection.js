import Link from "next/link";
import { categories } from "@/data/products";

export default function CategorySection() {
  return (
    <section className="max-w-[1440px] mx-auto px-6 lg:px-12 py-16">
      <h2 className="text-2xl font-bold text-[#111111] mb-8">Shop By Category</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map((category) => (
          <Link
            key={category.slug}
            href={`/products?category=${category.slug}`}
            className="group relative aspect-[4/5] rounded-lg overflow-hidden bg-[#f5f5f5]"
          >
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <h3 className="text-white text-xl font-bold mb-2">
                {category.name}
              </h3>
              <span className="inline-block bg-white text-black text-xs font-medium px-4 py-2 rounded-full group-hover:bg-gray-200 transition-colors">
                Shop
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
