import Link from "next/link";

export default function TrendingSection() {
  return (
    <section className="bg-[#111111] text-white py-20">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sm uppercase tracking-wider text-gray-400 mb-4">
              Trending Now
            </p>
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-none mb-6">
              AIR MAX
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
                COLLECTION
              </span>
            </h2>
            <p className="text-gray-400 text-base max-w-md mb-8">
              The Air Max family continues to push boundaries. Explore the
              latest additions that combine comfort with cutting-edge design.
            </p>
            <Link
              href="/products?type=lifestyle"
              className="inline-block bg-white text-black px-8 py-4 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              Shop Air Max
            </Link>
          </div>
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-[#222222] rounded-lg p-6 aspect-square flex items-center justify-center">
                  <img
                    src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/99486859-0ff3-46b4-949b-2d16af2ad421/air-max-90-mens-shoes-6n3vKB.png"
                    alt="Air Max 90"
                    className="w-full drop-shadow-lg transform hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="bg-[#222222] rounded-lg p-4">
                  <p className="text-xs text-gray-400">Air Max 90</p>
                  <p className="text-sm font-medium">$130</p>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="bg-[#222222] rounded-lg p-6 aspect-square flex items-center justify-center">
                  <img
                    src="https://static.nike.com/a/images/t_PDP_1728_v1/f_auto,q_auto:eco/awqkbfyfsqdqrshdqhsh/air-max-270-womens-shoes-Pgb94t.png"
                    alt="Air Max 270"
                    className="w-full drop-shadow-lg transform hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="bg-[#222222] rounded-lg p-4">
                  <p className="text-xs text-gray-400">Air Max 270</p>
                  <p className="text-sm font-medium">$160</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
