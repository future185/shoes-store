"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const { cartCount, favorites } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-[#f5f5f5] text-center py-2 px-4 text-xs font-medium">
        <p>Free Shipping on Orders Over $50 | New Styles Added Weekly</p>
      </div>

      {/* Main Navbar */}
      <nav className="bg-white sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0">
              <svg className="h-5 w-14" viewBox="0 0 69 32" fill="none">
                <path
                  d="M68.56 4.06C67.34 9.1 60.47 27.76 52.8 31.14C49.67 32.54 46.54 32.24 44.5 30.4C42.08 28.22 41.2 24.44 41.2 21.42C41.2 19.82 41.36 18.36 41.54 17.24C32.68 24.38 22.4 29.02 14.48 29.02C8.38 29.02 3.72 25.78 1.38 20.48C0.38 18.28 0 15.78 0 13.28C0 12.28 0.08 11.28 0.22 10.32L2.22 10.32C2.08 11.28 2 12.28 2 13.28C2 15.48 2.32 17.68 3.18 19.58C5.22 24.18 9.18 27.02 14.48 27.02C22.1 27.02 32.26 22.34 41.06 15.12C42.26 10.54 44.54 4.96 48.38 1.92C50.54 0.22 53.04 -0.38 55.24 0.22C58.44 1.12 60.5 4.42 60.5 4.42C60.5 4.42 62.16 1.28 65.02 0.62C66.96 0.2 68.44 0.9 68.96 2.56C69.06 2.96 69.02 3.46 68.56 4.06Z"
                  fill="black"
                />
              </svg>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              <Link
                href="/products?category=new"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                New & Featured
              </Link>
              <Link
                href="/products?category=men"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                Men
              </Link>
              <Link
                href="/products?category=women"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                Women
              </Link>
              <Link
                href="/products?type=running"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                Running
              </Link>
              <Link
                href="/products?type=training"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                Training
              </Link>
              <Link
                href="/products"
                className="text-sm font-medium hover:text-gray-500 transition-colors"
              >
                Sale
              </Link>
            </div>

            {/* Right Icons */}
            <div className="flex items-center space-x-4">
              {/* Search */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Search"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </button>

              {/* Favorites */}
              <Link
                href="/favorites"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
                aria-label="Favorites"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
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
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {favorites.length}
                  </span>
                )}
              </Link>

              {/* Cart */}
              <Link
                href="/cart"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
                aria-label="Cart"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] w-4 h-4 flex items-center justify-center rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 rounded-full hover:bg-gray-100 transition-colors"
                aria-label="Menu"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>

          {/* Search Bar */}
          {searchOpen && (
            <div className="py-4 border-t border-gray-100">
              <div className="relative max-w-lg mx-auto">
                <input
                  type="text"
                  placeholder="Search"
                  className="w-full bg-gray-100 rounded-full py-3 px-6 pr-12 text-sm focus:outline-none focus:ring-2 focus:ring-black"
                  autoFocus
                />
                <button className="absolute right-4 top-1/2 -translate-y-1/2">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-4">
            <Link
              href="/products?category=new"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              New & Featured
            </Link>
            <Link
              href="/products?category=men"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Men
            </Link>
            <Link
              href="/products?category=women"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Women
            </Link>
            <Link
              href="/products?type=running"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Running
            </Link>
            <Link
              href="/products?type=training"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Training
            </Link>
            <Link
              href="/products"
              className="block text-xl font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sale
            </Link>
          </div>
        )}
      </nav>
    </>
  );
}
