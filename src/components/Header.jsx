import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-white border-b-4 border-[#000066]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 py-2 flex justify-between items-center relative z-50 bg-white">
        <Link to="/" onClick={closeMenu} className="flex items-center">
          <img
            src="/Black and White Modern Minimalist Startup Logo.png"
            alt="Salesverse Logo"
            className="object-contain h-[60px] md:h-[90px]"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex gap-8 font-black text-sm tracking-wide uppercase">
          <Link to="/" className="hover:text-[#fe8c00] transition-colors">
            What We Do
          </Link>
          <Link
            to="/customer-success"
            className="hover:text-[#fe8c00] transition-colors"
          >
            Customer Success
          </Link>
          <Link
            to="/company"
            className="hover:text-[#fe8c00] transition-colors"
          >
            Company
          </Link>
          <Link
            to="/pricing"
            className="hover:text-[#fe8c00] transition-colors"
          >
            Pricing
          </Link>
        </div>

        {/* Desktop CTA */}
        <Link to="/contact" className="hidden lg:block">
          <button className="bg-[#fe8c00] text-white px-6 py-2.5 font-black uppercase tracking-wide border-2 border-[#000066] shadow-[4px_4px_0_#000066] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[2px_2px_0_#000066] active:shadow-none active:translate-y-[4px] active:translate-x-[4px] transition-all">
            Contact Us
          </button>
        </Link>

        {/* Mobile Hamburger Button */}
        <button className="lg:hidden p-2 text-[#000066]" onClick={toggleMenu}>
          {isMenuOpen ? (
            <X className="w-8 h-8" />
          ) : (
            <Menu className="w-8 h-8" />
          )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      <div
        className={`lg:hidden absolute w-full bg-white border-b-4 border-[#000066] transition-all duration-300 ease-in-out ${isMenuOpen ? "top-[76px] opacity-100 visible shadow-[0_8px_0_#000066]" : "-top-96 opacity-0 invisible"}`}
      >
        <div className="flex flex-col font-black text-lg uppercase tracking-wide px-6 py-8 gap-6">
          <Link
            to="/"
            onClick={closeMenu}
            className="hover:text-[#fe8c00] border-b-2 border-slate-100 pb-4"
          >
            What We Do
          </Link>
          <Link
            to="/customer-success"
            onClick={closeMenu}
            className="hover:text-[#fe8c00] border-b-2 border-slate-100 pb-4"
          >
            Customer Success
          </Link>
          <Link
            to="/company"
            onClick={closeMenu}
            className="hover:text-[#fe8c00] border-b-2 border-slate-100 pb-4"
          >
            Company
          </Link>
          <Link
            to="/pricing"
            onClick={closeMenu}
            className="hover:text-[#fe8c00] border-b-2 border-slate-100 pb-4"
          >
            Pricing
          </Link>
          <Link to="/contact" onClick={closeMenu}>
            <button className="w-full bg-[#fe8c00] text-white px-6 py-4 mt-4 font-black uppercase tracking-wide border-2 border-[#000066] shadow-[4px_4px_0_#000066] active:shadow-none transition-all">
              Contact Us
            </button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
