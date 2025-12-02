// src/components/Carousel.jsx

import React, { useEffect, useState } from "react";

const carouselItems = [
  {
    id: 1,
    image:
      "https://img.freepik.com/free-photo/arrangement-black-friday-shopping-carts-with-copy-space_23-2148667047.jpg?semt=ais_hybrid&w=740",
    title: "Mega Summer Sale",
    description: "Up to 50% off on clothing, electronics, and more!",
    cta: "Shop Now",
  },
  {
    id: 2,
    image:
      "https://img.freepik.com/free-photo/creative-black-friday-composition-with-copy-space_23-2148665642.jpg?semt=ais_hybrid&w=740",
    title: "New Arrivals Are Here",
    description: "Explore the latest trends in fashion and tech.",
    cta: "Explore",
  },
  {
    id: 3,
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSNWil9AODoQfGK3NbGxomuIDzECga4l1NYsQ&s",
    title: "Best Electronics Deals",
    description: "Get the lowest prices on your favorite gadgets.",
    cta: "Grab Deal",
  },
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const length = carouselItems.length;

  // Auto-slide every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === length - 1 ? 0 : prev + 1));
    }, 4000);
    return () => clearInterval(interval);
  }, [length]);

  return (
    <div className="relative w-full mx-auto px-4 py-6 overflow-hidden">
      <div className="relative h-[250px] md:h-[450px] rounded-xl">
        {carouselItems.map((item, index) => (
          <div
            key={item.id}
            className={`absolute top-0 left-0 w-full h-full transition-opacity duration-700 ease-in-out ${
              index === current ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover rounded-xl"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-black/40 text-white flex flex-col justify-center px-6 md:px-16 rounded-xl">
              <h2 className="text-2xl md:text-4xl font-bold">{item.title}</h2>
              <p className="mt-2 text-sm md:text-lg">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
