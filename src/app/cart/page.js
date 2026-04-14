"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, cartTotal, removeFromCart, updateQuantity } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-20 text-center">
        <svg className="w-16 h-16 text-gray-300 mx-auto mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
        </svg>
        <h1 className="text-2xl font-bold mb-2">Your Bag is Empty</h1>
        <p className="text-gray-500 mb-8">Once you add something to your bag, it will appear here. Ready to get started?</p>
        <Link href="/products" className="inline-block bg-black text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
          Shop Now
        </Link>
      </div>
    );
  }

  const shipping = cartTotal >= 50 ? 0 : 8;
  const tax = Math.round(cartTotal * 0.08 * 100) / 100;
  const total = cartTotal + shipping + tax;

  return (
    <div className="max-w-[1440px] mx-auto px-6 lg:px-12 py-8">
      <nav className="text-xs text-gray-500 mb-8">
        <Link href="/" className="hover:text-black">Home</Link>
        <span className="mx-2">/</span>
        <span className="text-black">Bag</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <h1 className="text-2xl font-bold mb-2">Bag</h1>
          <p className="text-sm text-gray-500 mb-8">{cartItems.length} {cartItems.length === 1 ? "item" : "items"}</p>

          <div className="divide-y divide-gray-200">
            {cartItems.map((item) => (
              <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 py-6">
                <div className="relative w-36 h-36 bg-[#f5f5f5] rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={item.images[0]} alt={item.name} fill className="object-cover" sizes="144px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="text-base font-medium">{item.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">{item.subtitle}</p>
                      <p className="text-sm text-gray-500">Size: US {item.selectedSize}</p>
                    </div>
                    <p className="text-base font-medium">${item.price * item.quantity}</p>
                  </div>

                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-gray-300 rounded-lg">
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity - 1)}
                        className="px-3 py-1.5 text-sm hover:bg-gray-100 transition-colors"
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>
                      <span className="px-4 py-1.5 text-sm font-medium border-x border-gray-300">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                        className="px-3 py-1.5 text-sm hover:bg-gray-100 transition-colors"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id, item.selectedSize)}
                      className="text-sm text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-[#f5f5f5] rounded-2xl p-8 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Summary</h2>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Shipping</span>
                <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Estimated Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
            </div>

            <div className="border-t border-gray-300 mt-4 pt-4">
              <div className="flex justify-between text-base font-bold">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {shipping === 0 && (
              <p className="text-xs text-green-600 mt-2">You qualify for free shipping!</p>
            )}

            <Link
              href="/checkout"
              className="block w-full bg-black text-white text-center py-4 rounded-full text-sm font-medium mt-6 hover:bg-gray-800 transition-colors"
            >
              Checkout
            </Link>

            <div className="mt-6 pt-6 border-t border-gray-300">
              <p className="text-xs text-gray-500 text-center">
                We accept: Visa, Mastercard, Amex, Discover, PayPal
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
