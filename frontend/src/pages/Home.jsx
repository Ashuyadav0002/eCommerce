import React from "react";
import HeroSection from "../components/HeroSection";
import FeaturedProducts from "../components/FeaturedProducts";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import NewsletterSignup from "../components/NewsletterSignup";
import Footer from "../components/Footer";
import Carousel from "../components/Crousel";

const Home = () => {
  return (
    <div>
      <Carousel />
      <FeaturedProducts />
      <WhyChooseUs />
      <Testimonials />
      <NewsletterSignup />
      <Footer />
    </div>
  );
};

export default Home;
