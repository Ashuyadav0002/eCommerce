import React from "react";

const testimonials = [
  {
    name: "Rohit Sharma",
    role: "Verified Buyer",
    message:
      "Absolutely loved the products! Great quality and super fast delivery. I’ll definitely shop again.",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
  },
  {
    name: "Priya Mehra",
    role: "Frequent Shopper",
    message:
      "One of the best e-commerce experiences I’ve had. The interface is smooth, and support is excellent!",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Aman Kapoor",
    role: "Entrepreneur",
    message:
      "Highly recommended! They offer competitive prices and always deliver on time. Top-notch service!",
    image: "https://randomuser.me/api/portraits/men/60.jpg",
  },
];

const Testimonials = () => {
  return (
    <section className="py-16 px-6 lg:px-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 mb-12 max-w-2xl mx-auto">
          We’ve helped thousands of customers get the best shopping experience —
          here's what some of them have to say.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl shadow-sm p-6 border hover:shadow-md transition"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border"
                />
                <div className="text-left">
                  <h4 className="text-sm font-semibold text-gray-800">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 leading-relaxed italic">
                “{testimonial.message}”
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
