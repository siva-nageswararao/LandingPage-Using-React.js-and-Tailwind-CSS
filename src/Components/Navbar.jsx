import React, { useState } from "react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="text-gray-600 body-font mt-[30px] px-5 md:px-[100px]">
      {/* DESKTOP VIEW */}
      <div className="hidden md:flex justify-between items-center">
        {/* Logo */}
        <a className="flex items-center title-font font-medium text-gray-900">
          <img src="logo-img.png" alt="Amazon" className="h-14" />
          <span className="ml-3 text-xl font-Bold">Positivus</span>
        </a>

        {/* Nav links */}
        <div className="ml-auto flex items-center space-x-10">
          <nav className="flex space-x-10 text-base">
            <a className="hover:text-gray-900 cursor-pointer">About Us</a>
            <a className="hover:text-gray-900 cursor-pointer">Services</a>
            <a className="hover:text-gray-900 cursor-pointer">Use Cases</a>
            <a className="hover:text-gray-900 cursor-pointer">Pricing</a>
            <a className="hover:text-gray-900 cursor-pointer">Blog</a>
          </nav>

        {/* Button */}
        <button className="flex justify-center items-center border border-black text-black bg-white px-3 py-2 rounded-lg text-sm transition">
          <span className="pl-2">Request a quote</span>
          <svg
            className="w-4 h-4 ml-1"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
          </svg>
        </button>
        </div>
      </div>

      {/* MOBILE VIEW */}
      <div className="flex md:hidden justify-between items-center">
        {/* Logo */}
        <a className="flex items-center title-font font-medium text-gray-900">
          <svg
            className="w-10 h-10 text-white p-2 bg-indigo-500 rounded-full"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
          </svg>
          <span className="ml-3 text-xl">Positivus</span>
        </a>

        {/* Hamburger menu */}
        <button
          onClick={toggleMenu}
          className="text-gray-800 hover:text-gray-600 focus:outline-none"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-4">
          <nav className="flex flex-col space-y-2 text-base">
            <a className="hover:text-gray-900 cursor-pointer">About Us</a>
            <a className="hover:text-gray-900 cursor-pointer">Services</a>
            <a className="hover:text-gray-900 cursor-pointer">Use Cases</a>
            <a className="hover:text-gray-900 cursor-pointer">Pricing</a>
            <a className="hover:text-gray-900 cursor-pointer">Blog</a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
