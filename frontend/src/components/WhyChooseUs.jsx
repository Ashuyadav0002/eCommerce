import React from "react";
import {
  LocalShipping,
  SupportAgent,
  VerifiedUser,
  Payment,
} from "@mui/icons-material";

const features = [
  {
    title: "Free & Fast Delivery",
    description:
      "Enjoy free delivery on orders above ₹499 with lightning-fast shipping.",
    icon: <LocalShipping fontSize="large" className="text-indigo-600" />,
  },
  {
    title: "Secure Payments",
    description:
      "All transactions are encrypted and 100% safe through trusted gateways.",
    icon: <Payment fontSize="large" className="text-indigo-600" />,
  },
  {
    title: "24/7 Customer Support",
    description:
      "Have questions? Our support team is always here for you — anytime.",
    icon: <SupportAgent fontSize="large" className="text-indigo-600" />,
  },
  {
    title: "Trusted & Verified",
    description:
      "We work only with verified vendors to ensure top product quality.",
    icon: <VerifiedUser fontSize="large" className="text-indigo-600" />,
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-16 px-6 lg:px-20 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-4">
          Why Shop With Us?
        </h2>
        <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
          We’re not just another store. We provide a modern, smooth and secure
          experience that makes shopping easy and enjoyable.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm p-6 border hover:shadow-md transition"
            >
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
