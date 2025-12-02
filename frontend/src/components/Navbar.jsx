import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  Search as SearchIcon,
  ShoppingCart as ShoppingCartIcon,
  Menu as MenuIcon,
  Close as CloseIcon,
} from "@mui/icons-material";
import { Badge } from "@mui/material";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";
import axios from "axios";
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong";

const Navbar = () => {
  const [products, setProducts] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [query, setQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const image = localStorage.getItem("image");
  const name = localStorage.getItem("name") || "Guest";
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [role, setRole] = useState();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const ownData = JSON.parse(localStorage.getItem("ownData"));
    setRole(ownData);
  }, []);

  useEffect(() => {
    const storedAuth = localStorage.getItem("ownData");
    if (storedAuth) {
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/products");
        setProducts(res.data);
      } catch (err) {
        console.error("Failed to fetch products", err);
      }
    };

    fetchProducts();
  }, []);

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/cart", {
          withCredentials: true,
        });
        setCartCount(res?.data?.length || []);
        console.log(res?.data?.length);
      } catch (error) {
        console.error("Failed to load cart:", error);
      }
    };

    fetchCart();
  }, [menuOpen]);

  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleSearch = (id) => {
    setQuery(""); // optional: clear search after click
    navigate(`/product/${id}`);
  };

  const handleLogout = () => {
    setQuery(""); // optional: clear search after click
    localStorage.removeItem("ownData");
    setIsLoggedIn(false);
    navigate("/");
    window.location.reload();
    setDropdownOpen(false);
  };

  const navLinks = [
    { to: "/", label: "Home" },
    {
      to: "/products",
      label: "Shop",
    },
    ...(isLoggedIn
      ? [
        ...(role.role === "admin"
          ? [
            {
              to: "/admin",
              label: "Admin",
            },
          ]
          : []),
      ]
      : [
        {
          to: "/login",
          label: "Login",
        },
      ]),
  ];

  const mobNavLinks = [
    { to: "/", label: "Home" },
    {
      to: "/products",
      label: "Shop",
    },
    ...(isLoggedIn
      ? [
        {
          to: "/profile",
          label: "Profile",
        },
        {
          to: "/orders",
          label: "Orders",
        },
        ...(role.role === "admin"
          ? [
            {
              to: "/admin",
              label: "Admin",
            },
          ]
          : []),
      ]
      : [
        {
          to: "/login",
          label: "Login",
        },
      ]),
  ];

  return (
    <header className="bg-white/80 backdrop-blur-lg shadow-sm sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="text-xl font-bold text-gray-900">
            eCommerce
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6 items-center text-sm font-medium text-neutral-600">
            {navLinks.map((link, i) => (
              <Link
                key={i}
                to={link.to}
                className={`flex items-center gap-1 p-1 px-2 rounded-md ${location.pathname === link.to
                  ? "bg-gradient-to-br from-teal-500 to-teal-700 text-white"
                  : "hover:bg-gray-100"
                  }`}
              >
                {link.icon} {link.label}
              </Link>
            ))}

            {/* Search Input */}
            <div className="relative">
              <div
                className={`flex items-center border border-gray-200 rounded-md px-2 py-1 bg-white shadow-sm `}
              >
                <SearchIcon fontSize="small" className="text-gray-500 mr-1" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search..."
                  className="outline-none text-sm w-40"
                />
              </div>

              {query && (
                <ul className="absolute z-10 bg-white border w-48 mt-1 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                  {filteredProducts.length > 0 ? (
                    filteredProducts.slice(0, 6).map((item, i) => (
                      <li
                        key={i}
                        onClick={() => handleSearch(item._id)}
                        className="p-2 text-sm hover:bg-gray-100 cursor-pointer"
                      >
                        {item.title}
                      </li>
                    ))
                  ) : (
                    <li className="p-2 text-gray-500">No results found</li>
                  )}
                </ul>
              )}
            </div>

            {isLoggedIn && (
              <div className="relative">
                <div
                  onClick={() => setDropdownOpen((prev) => !prev)}
                  className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md bg-gradient-to-br from-teal-500 to-teal-700 text-white flex items-center justify-center text-lg font-semibold cursor-pointer"
                >
                  {image ? (
                    <img
                      src={image}
                      alt="avatar"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    name?.charAt(0)?.toUpperCase()
                  )}
                </div>

                {dropdownOpen && (
                  <div className="absolute right-0 mt-3 w-56 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
                    <div className="py-2">
                      <Link
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        to="/profile"
                        className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                      >
                        <AccountCircleIcon className="mr-2 text-teal-600" />{" "}
                        View Profile
                      </Link>

                      {isLoggedIn && (
                        <>
                          {" "}
                          <Link
                            onClick={() => setDropdownOpen((prev) => !prev)}
                            to="/cart"
                            className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                          >
                            <Badge
                              badgeContent={cartCount}
                              color="error"
                              overlap="circular"
                              max={9}
                            >
                              <ShoppingCartIcon className="mr-2 text-teal-600" />
                            </Badge>
                            Cart
                          </Link>
                          <Link
                            onClick={() => setDropdownOpen((prev) => !prev)}
                            to="/orders"
                            className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                          >
                            <ReceiptLongIcon className="mr-2 text-teal-600" />{" "}
                            Orders
                          </Link>
                        </>
                      )}

                      <button
                        onClick={handleLogout}
                        className="flex items-center w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition"
                      >
                        <LogoutIcon className="mr-2 text-teal-600" /> Logout
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Mobile - Menu + Cart */}
          <div className="md:hidden flex items-center gap-4">
            {isLoggedIn && (
              <Link to="/cart" className="relative">
                <ShoppingCartIcon />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
            )}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-gray-700"
            >
              <MenuIcon />
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <div className="md:hidden pb-5">
          <div className="relative">
            {location.pathname === "/products" && (
              <div
                className={`flex items-center border border-gray-200 rounded-md px-3 py-2 bg-white shadow-sm`}
              >
                <SearchIcon fontSize="small" className="text-gray-500 mr-2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products..."
                  className="outline-none text-sm w-full"
                />
              </div>
            )}
            {query && (
              <ul className="absolute z-10 bg-white border w-full mt-1 rounded-xl shadow-xl max-h-60 overflow-y-auto">
                {filteredProducts.length > 0 ? (
                  filteredProducts.slice(0, 6).map((item, i) => (
                    <li
                      key={i}
                      onClick={() => handleSearch(item._id)}
                      className="p-2 text-sm hover:bg-gray-100 cursor-pointer"
                    >
                      {item.title}
                    </li>
                  ))
                ) : (
                  <li className="p-2 text-gray-500">No results found</li>
                )}
              </ul>
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Slide-In Menu */}
      <div
        className={`fixed top-0 left-0 h-screen bg-black/30 backdrop-blur w-full z-40 transform transition-transform duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"
          } md:hidden`}
      >
        <div className="flex flex-col px-6 py-6 space-y-5 w-[70%] bg-white h-full text-neutral-700 text-base font-medium shadow-2xl">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Menu</h2>
            <button
              onClick={() => setMenuOpen(false)}
              className="text-gray-600 hover:text-black"
            >
              <CloseIcon />
            </button>
          </div>

          {/* Mobile Nav Links */}
          <div className="flex flex-col gap-4">
            {mobNavLinks.map((link, i) => (
              <Link
                key={i}
                to={link.to}
                onClick={() => setMenuOpen(false)}
                className={`flex items-center gap-3 rounded-md px-3 py-2 ${location.pathname === link.to
                  ? "bg-indigo-100 text-indigo-700 font-semibold"
                  : "hover:bg-gray-100"
                  }`}
              >
                <span className="text-indigo-600">{link.icon}</span>
                {link.label}
              </Link>
            ))}
          </div>

          {isLoggedIn && (
            <>
              <div className="border-t pt-4" />
              <button
                onClick={() => {
                  localStorage.clear();
                  setIsLoggedIn(false);
                  setMenuOpen(false);
                  window.location.reload();
                }}
                className="flex items-center gap-2 justify-center px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-500 hover:text-white transition-all text-sm font-semibold"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
