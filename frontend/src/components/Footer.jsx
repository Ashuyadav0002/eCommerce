import React from "react";
import {
  Facebook,
  Twitter,
  Instagram,
  LinkedIn,
  Apple,
  Android,
  Email,
  Phone,
  LocationOn,
} from "@mui/icons-material";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-neutral-950 text-gray-300 pt-12 pb-6 px-4 sm:px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-14">
        {/* Company Info */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            🛍️ ShopEase
          </h2>
          <p className="text-sm text-gray-400 leading-relaxed">
            Seamless shopping with quality products, secure checkout, and
            lightning-fast delivery.
          </p>
          <div className="flex space-x-3 mt-4">
            <a href="#" className="hover:text-white transition">
              <Facebook fontSize="small" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Twitter fontSize="small" />
            </a>
            <a href="#" className="hover:text-white transition">
              <Instagram fontSize="small" />
            </a>
            <a href="#" className="hover:text-white transition">
              <LinkedIn fontSize="small" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Explore</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-white">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Support</h3>
          <ul className="space-y-3 text-sm">
            <li>
              <Link to="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-white">
                FAQs
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms" className="hover:text-white">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Download App + Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Download App
          </h3>
          <div className="space-y-3">
            <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-md hover:bg-gray-700 transition w-full sm:w-auto">
              <Apple fontSize="small" /> <span>App Store</span>
            </button>
            <button className="flex items-center gap-2 bg-gray-800 px-4 py-2 rounded-md hover:bg-gray-700 transition w-full sm:w-auto">
              <Android fontSize="small" /> <span>Google Play</span>
            </button>
          </div>

          <div className="mt-6 space-y-3 text-sm text-gray-400">
            <div className="flex items-start gap-2">
              <LocationOn fontSize="small" /> <span>Delhi NCR, India</span>
            </div>
            <div className="flex items-start gap-2">
              <Email fontSize="small" /> <span>help@shopease.com</span>
            </div>
            <div className="flex items-start gap-2">
              <Phone fontSize="small" /> <span>+91 90000 12345</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-12 pt-6 border-t border-gray-800 text-sm text-center text-gray-500">
        © {new Date().getFullYear()} ShopEase. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
