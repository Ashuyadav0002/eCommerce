import React from "react";
import { Link } from "react-router-dom";

const image = ["https://illustrations.popsy.co/gray/online-shopping.svg"];

const HeroSection = () => {
  return (
    <section className="bg-gradient-to-r from-white via-gray-50 to-blue-50 py-16 px-6 lg:px-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12">
        {/* Text Content */}
        <div className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
            Elevate Your Shopping Experience
          </h1>
          <p className="text-lg text-gray-600">
            Discover high-quality products, unbeatable deals, and effortless
            shopping — all in one place.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              to="/products"
              className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition"
            >
              Shop Now
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 border border-indigo-600 text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition"
            >
              Contact Us
            </Link>
          </div>
        </div>

        {/* Hero Image Slideshow */}
        <div className="hidden md:block">
          <img
            src={image}
            alt={"Hero Image"}
            className="w-[60%] h-[60%] mx-auto transition duration-500 ease-in-out"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
