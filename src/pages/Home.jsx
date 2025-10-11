import HeroSlider from "../components/hero/HeroSlider";
import CategoryList from "../components/categories/CategoryList";
import NewArrivals from "../components/listings/NewArrivals";
import BestSellers from "../components/listings/BestSellers";
import Testimonials from "../components/testimonials/Testimonials";
import InstagramFeed from "../components/instagram/InstagramFeed";

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSlider />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <CategoryList />
        <NewArrivals />

        {/* Featured Quote Section */}
        <section className="my-10 sm:my-12 md:my-16">
          <div className="bg-[#f9e8d2] px-4 sm:px-6 md:px-10 py-8 sm:py-10 md:py-14 rounded-xl sm:rounded-2xl shadow-lg transition-all duration-300">
            <blockquote className="text-center text-gray-800 text-base sm:text-lg md:text-xl lg:text-2xl font-serif leading-relaxed max-w-3xl md:max-w-4xl mx-auto">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-8 w-8 sm:h-10 sm:w-10 mx-auto mb-4 text-amber-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 13h6m2 0a2 2 0 100-4h-6a2 2 0 100 4zM7 8v2a2 2 0 002 2h1"
                />
              </svg>
              <p className="px-2 sm:px-4 md:px-6">
                “Her story is a celebration of resilience, proving that passion
                can redefine the boundaries of fashion...”
              </p>
              <footer className="mt-5 sm:mt-6 text-sm sm:text-base font-semibold text-gray-600">
                — Josh Talk
              </footer>
            </blockquote>
          </div>
        </section>

        <BestSellers />
        <InstagramFeed />
        <Testimonials />
      </div>
    </div>
  );
}
