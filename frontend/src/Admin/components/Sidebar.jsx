import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import DashboardIcon from "@mui/icons-material/Dashboard";
import InventoryIcon from "@mui/icons-material/Inventory";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import GroupIcon from "@mui/icons-material/Group";
import MenuOpenIcon from "@mui/icons-material/MenuOpen";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Sidebar = () => {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { path: "/admin", label: "Dashboard", icon: <DashboardIcon /> },
    { path: "/admin/products", label: "Products", icon: <InventoryIcon /> },
    { path: "/admin/orders", label: "Orders", icon: <ShoppingCartIcon /> },
    { path: "/admin/users", label: "Users", icon: <GroupIcon /> },
  ];

  return (
    <>
      {/* Mobile Top Menu Icon */}
      {!mobileOpen && (
        <div className="md:hidden flex items-center justify-center rounded-full w-10 h-10 bg-black/40 backdrop-blur-sm  text-white px-4 py-3 shadow z-50 fixed top-33 right-3">
          {/* <h2 className="text-lg font-semibold">🛍️ Admin</h2> */}
          <button onClick={() => setMobileOpen(true)}>
            <MenuIcon className="text-black text-2xl" />
          </button>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside
        className={`hidden md:block w-16 bg-[#1f2937] mt-16 pt-10 text-white h-screen fixed top-0 left-0 shadow-md z-40 transition-all duration-300`}
      >
        {/* Collapse Toggle */}
        {/* Navigation */}
        <nav className="flex flex-col space-y-1">
          {navLinks.map(({ path, label, icon }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`relative flex items-center gap-4 px-4 py-3 transition-all duration-200 group ${
                  isActive ? "text-gray-00 font-semibold" : "hover:bg-[#161d25]"
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-yellow-300 rounded-r-md" />
                )}
                <span className="text-sm">{icon}</span>

                <span className="absolute left-full ml-2 w-max bg-gray-800 text-sm px-2 py-1 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 text-white">
                  {label}
                </span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Mobile Sidebar */}
      <div
        className={`md:hidden fixed z-51 top-0 left-0 w-64 h-[100vh] bg-[#1f2937] text-white transform transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <h2 className="text-lg font-semibold">🛍️ Admin</h2>
          <button onClick={() => setMobileOpen(false)}>
            <CloseIcon className="text-white text-2xl" />
          </button>
        </div>
        <hr />
        <nav className="flex flex-col space-y-1 px-2 pt-2">
          {navLinks.map(({ path, label, icon }) => {
            const isActive = pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setMobileOpen(false)}
                className={`relative flex items-center gap-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? "bg-yellow-400 text-gray-900 font-semibold"
                    : "text-gray-300 hover:bg-yellow-500 hover:text-black"
                }`}
              >
                <span className="text-sm">{icon}</span>
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
      {mobileOpen && (
        <div
          className="md:hidden fixed top-0 left-0 w-full h-full bg-black/40 backdrop-blur-sm z-50"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;
