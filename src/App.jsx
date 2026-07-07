import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import CustomerSuccess from "./pages/CustomerSuccess";
import Company from "./pages/Company";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import WhatWeDo from "./pages/WhatWeDo";

// This component ensures the page scrolls to the top on every route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#ffffff] font-sans text-[#000066] selection:bg-[#fe8c00] selection:text-white flex flex-col overflow-x-hidden">
        <Header />
        <main className="flex-grow pt-24">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/whatwedo" element={<WhatWeDo />} />
            <Route path="/customer-success" element={<CustomerSuccess />} />
            <Route path="/company" element={<Company />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
