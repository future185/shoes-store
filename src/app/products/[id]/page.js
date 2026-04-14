"use client";

import { useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { addToCart, toggleFavorite, isFavorite } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [sizeError, setSizeError] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-500 mb-8">The product you are looking for does not exist.</p>
        <Link
          href="/products"
          className="inline-block bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          Shop All Products
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.type === product.type)
    .slice(0, 4);

  const handleAddToCart = () => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    setSizeError(false);
    addToCart(product, selectedSize);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
      <nav className="text-xs text-gray-500 mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-black">All Shoes</Link>
        <span className="mx-2">/</span>
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div className="space-y-4">
          <div className="relative aspect-square bg-[#f5f5f5] rounded-2xl overflow-hidden">
            <Image
              src={product.images[selectedImage]}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.new && (
              <span className="absolute top-4 left-4 bg-black text-white text-xs font-bold px-3 py-1.5 rounded">NEW</span>
            )}
            {product.originalPrice && (
              <span className="absolute top-12 left-4 bg-[#d32f2f] text-white text-xs font-bold px-3 py-1.5 rounded">SALE</span>
            )}
          </div>

          <div className="flex gap-3">
            {product.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === idx ? "border-black" : "border-transparent hover:border-gray-300"
                }`}
              >
                <Image src={img} alt={`${product.name} view ${idx + 1}`} fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="lg:max-w-lg">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-[#111111] mb-1">{product.name}</h1>
            <p className="text-base text-gray-500 mb-4">{product.subtitle}</p>

            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl font-bold">${product.price}</span>
              {product.originalPrice && (
                <>
                  <span className="text-lg text-gray-400 line-through">${product.originalPrice}</span>
                  <span className="text-sm font-medium text-[#d32f2f]">
                    {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}% off
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}`}
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-sm text-gray-500">({product.reviews.toLocaleString()} Reviews)</span>
            </div>
          </div>

          {/* Colors */}
          <div className="mb-6">
            <p className="text-sm font-medium mb-3">Colors Available</p>
            <div className="flex gap-2">
              {product.colors.map((color, idx) => (
                <div
                  key={idx}
                  className="w-7 h-7 rounded-full border-2 border-gray-200 cursor-pointer hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-3">
              <p className="text-sm font-medium">Select Size</p>
              <button className="text-sm text-gray-500 underline">Size Guide</button>
            </div>
            {sizeError && <p className="text-sm text-[#d32f2f] mb-2">Please select a size.</p>}
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => { setSelectedSize(size); setSizeError(false); }}
                  className={`py-3 text-sm font-medium rounded-lg border transition-colors ${
                    selectedSize === size ? "border-black bg-black text-white" : "border-gray-300 hover:border-black"
                  }`}
                >
                  US {size}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart & Favorite */}
          <div className="space-y-3 mb-8">
            <button
              onClick={handleAddToCart}
              className={`w-full py-4 rounded-full text-sm font-medium transition-all duration-300 ${
                addedToCart ? "bg-green-600 text-white" : "bg-black text-white hover:bg-gray-800"
              }`}
            >
              {addedToCart ? "Added to Bag" : "Add to Bag"}
            </button>
            <button
              onClick={() => toggleFavorite(product)}
              className={`w-full py-4 rounded-full text-sm font-medium border transition-colors ${
                favorited ? "border-red-500 text-red-500 bg-red-50" : "border-gray-300 hover:border-black"
              }`}
            >
              {favorited ? "Saved to Favorites" : "Favorite"}
              <svg
                className={`w-4 h-4 inline-block ml-1 ${favorited ? "fill-red-500 text-red-500" : ""}`}
                fill={favorited ? "currentColor" : "none"}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          {/* Description */}
          <div className="border-t border-gray-200 pt-8">
            <p className="text-base leading-relaxed text-gray-600 mb-6">{product.description}</p>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Free shipping on orders over $50
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Free 60-day returns
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Pay in 4 with Klarna
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="mt-20 pt-12 border-t border-gray-200">
          <h2 className="text-2xl font-bold mb-8">You Might Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
