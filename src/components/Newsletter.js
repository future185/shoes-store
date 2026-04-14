"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="bg-[#f5f5f5] py-16">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-2xl md:text-3xl font-bold mb-3">
          Become a Nike Member
        </h2>
        <p className="text-gray-500 text-sm max-w-md mx-auto mb-6">
          Sign up for free. Join the community to get the latest shoes, member
          exclusives, and the best of Nike delivered to you.
        </p>
        {submitted ? (
          <p className="text-sm font-medium text-green-600">
            Thanks for signing up! Check your email for the latest updates.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="flex-1 px-6 py-3 rounded-full border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-black"
              required
            />
            <button
              type="submit"
              className="bg-black text-white px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Sign Up
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
