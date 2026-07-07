import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#000066] text-white pt-12 md:pt-16 pb-8 px-4 md:px-0 border-t-4 border-[#fe8c00]">
      <div className="max-w-7xl mx-auto md:px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-12 mb-12 md:mb-16">
        <div>
          <div className="mb-4 md:mb-6 p-2 bg-white inline-block">
            <img
              src="/Black and White Modern Minimalist Startup Logo.png"
              alt="Salesverse Logo"
              className="object-contain h-[50px] md:h-[70px]"
            />
          </div>
          <p className="font-black text-xs md:text-sm uppercase tracking-wide text-white/60 mb-2 md:mb-4">
            B2B Lead Generation Agency
          </p>
          <p className="font-black text-xs md:text-sm uppercase text-[#fe8c00]">
            test2 | Linkedin-in
          </p>
        </div>

        <div>
          <h4 className="font-black uppercase mb-4 md:mb-6 text-[#fe8c00]">
            Quick Links
          </h4>
          <ul className="space-y-2 md:space-y-3 font-bold text-sm uppercase tracking-wide text-white/80">
            <li>
              <Link to="/" className="hover:text-[#fe8c00]">
                What We Do
              </Link>
            </li>
            <li>
              <Link to="/customer-success" className="hover:text-[#fe8c00]">
                Customer Success
              </Link>
            </li>
            <li>
              <Link to="/company" className="hover:text-[#fe8c00]">
                Company
              </Link>
            </li>
            <li>
              <Link to="/pricing" className="hover:text-[#fe8c00]">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#fe8c00]">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-black uppercase mb-4 md:mb-6 text-[#fe8c00]">
            Services
          </h4>
          <ul className="space-y-2 md:space-y-3 font-bold text-sm uppercase tracking-wide text-white/80">
            <li>
              <Link to="/" className="hover:text-[#fe8c00]">
                Appointment Setting
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-[#fe8c00]">
                Sales Development
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-black uppercase mb-4 md:mb-6 text-[#fe8c00]">
            Contact Us
          </h4>
          <ul className="space-y-3 md:space-y-4 font-bold text-sm text-white/80">
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 md:w-5 md:h-5 text-[#fe8c00] shrink-0" />{" "}
              <span className="truncate">+91 9372944370</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 md:w-5 md:h-5 text-[#fe8c00] shrink-0" />{" "}
              <span className="truncate">mansi@salesverse.co</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 md:w-5 md:h-5 text-[#fe8c00] shrink-0" />{" "}
              <span className="truncate">Mumbai, India</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pt-6 md:pt-8 border-t-2 border-white/10 font-black text-[10px] md:text-xs uppercase tracking-widest text-white/40 text-center mt-6 md:mt-8">
        Copyright © 2024 Salesverse. All Rights Reserved.
      </div>
    </footer>
  );
}
