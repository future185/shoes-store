"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { toggleFavorite, isFavorite } = useCart();
  const favorited = isFavorite(product.id);

  return (
    <div className="group">
      <div className="relative aspect-square bg-[#f5f5f5] rounded-lg overflow-hidden mb-3">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {/* Favorite Button */}
        <button
          onClick={() => toggleFavorite(product)}
          className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition-transform"
          aria-label={favorited ? "Remove from favorites" : "Add to favorites"}
        >
          <svg
            className={`w-4 h-4 ${favorited ? "fill-red-500 text-red-500" : "text-gray-600"}`}
            fill={favorited ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          {product.new && (
            <span className="bg-black text-white text-[10px] font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
          {product.originalPrice && (
            <span className="bg-[#d32f2f] text-white text-[10px] font-bold px-2 py-1 rounded">
              SALE
            </span>
          )}
        </div>
      </div>

      <Link href={`/products/${product.id}`}>
        <div className="space-y-1">
          {product.new && (
            <p className="text-sm font-medium text-[#d32f2f]">Just In</p>
          )}
          <h3 className="text-sm font-medium text-[#111111] group-hover:text-gray-600 transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500">{product.subtitle}</p>
          <p className="text-sm text-gray-500 capitalize">
            {product.colors.length} {product.colors.length === 1 ? "Color" : "Colors"}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <span className="text-sm font-medium text-[#111111]">
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 line-through">
                ${product.originalPrice}
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
}
