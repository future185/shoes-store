import Link from "next/link";

export default function HeroBanner() {
  return (
    <section className="relative bg-[#f5f5f5] overflow-hidden">
      {/* Hero Content */}
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-center min-h-[600px] py-12">
          {/* Text Content */}
          <div className="lg:w-1/2 text-center lg:text-left z-10 mb-8 lg:mb-0">
            <p className="text-sm font-medium uppercase tracking-wider mb-2">
              Nike Running
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none mb-6 tracking-tighter">
              JUST
              <br />
              DO IT.
            </h1>
            <p className="text-base md:text-lg text-gray-600 max-w-md mx-auto lg:mx-0 mb-8">
              Discover the latest styles and innovations in Nike footwear.
              Performance meets design in every step.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/products"
                className="inline-block bg-black text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Shop Now
              </Link>
              <Link
                href="/products?category=new"
                className="inline-block bg-white text-black px-8 py-4 rounded-full text-sm font-medium border border-gray-300 hover:border-black transition-colors"
              >
                Explore New Arrivals
              </Link>
            </div>
          </div>

          {/* Hero Image */}
          <div className="lg:w-1/2 relative">
            <div className="relative w-full max-w-lg mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 rounded-full blur-3xl opacity-20 scale-110" />
              <img
                src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-90-mens-shoes-6n3vKB.png"
                alt="Nike Air Max 90"
                className="relative w-full drop-shadow-2xl transform -rotate-12 hover:rotate-0 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent" />
    </section>
  );
}
