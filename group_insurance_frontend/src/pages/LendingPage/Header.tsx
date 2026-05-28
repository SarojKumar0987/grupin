import React, { useState } from "react";
import antWOrksLogo from "/images/logo/antworkslogo.png";

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow z-50">
      <nav className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8">
        {/* Logo */}
        <div className="flex lg:flex-5">
          <a href="#" className="-m-1.5 p-1.5 flex items-center">
            <img
              src={antWOrksLogo}
              alt="Company Logo"
              className="h-12 w-auto"
            />
            
          </a>
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex lg:gap-x-12">
          <a href="#" className="text-sm font-semibold text-gray-900 hover:text-indigo-600">
            Product
          </a>
          <a href="#" className="text-sm font-semibold text-gray-900 hover:text-indigo-600">
            Features
          </a>
          <a href="#" className="text-sm font-semibold text-gray-900 hover:text-indigo-600">
            Marketplace
          </a>
          <a href="#" className="text-sm font-semibold text-gray-900 hover:text-indigo-600">
            Company
          </a>
        </div>

        {/* Login Button */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          <a
            href="#"
            className="text-sm font-semibold text-gray-900 hover:text-indigo-600"
          >
            Log in →
          </a>
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-700 rounded-md hover:bg-gray-100"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-md">
          <div className="px-4 py-3 space-y-2">
            <a href="#" className="block text-gray-900 font-medium hover:text-indigo-600">
              Product
            </a>
            <a href="#" className="block text-gray-900 font-medium hover:text-indigo-600">
              Features
            </a>
            <a href="#" className="block text-gray-900 font-medium hover:text-indigo-600">
              Marketplace
            </a>
            <a href="#" className="block text-gray-900 font-medium hover:text-indigo-600">
              Company
            </a>
            <a href="#" className="block text-gray-900 font-medium hover:text-indigo-600">
              Log in
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
