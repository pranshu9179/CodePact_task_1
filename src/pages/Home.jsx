import React from "react";
import HeroSlider from "../components/hero/HeroSlider";
import CategoryList from "../components/categories/CategoryList";
import NewArrivals from "../components/listings/NewArrivals";
import BestSellers from "../components/listings/BestSellers";
import Testimonials from "../components/testimonials/Testimonials";
import InstagramFeed from "../components/instagram/InstagramFeed";

export default function Home() {
  return (
    <div>
      <HeroSlider />
      <div className="container mx-auto px-4">
        <CategoryList />
        <NewArrivals />
        <section className="my-10">
          <div className="bg-amber-50 p-8 rounded-md">
            <blockquote className="text-center italic text-gray-700 max-w-3xl mx-auto">
              "Comfort by Noor defied all odds to revolutionize modest
              fashion..."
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
