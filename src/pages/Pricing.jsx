import React from "react";
import { Link } from "react-router-dom";

export default function Pricing() {
  return (
    <section className="py-20 md:py-32 min-h-[80vh] flex items-center bg-white">
      <div className="max-w-5xl mx-auto px-4 md:px-6 text-center w-full">
        <div className="border-4 border-[#000066] p-8 md:p-16 shadow-[6px_6px_0_#fe8c00] md:shadow-[12px_12px_0_#fe8c00] bg-slate-50">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-6 md:mb-8 leading-tight text-[#000066]">
            Ready to kick your demand into gear?
          </h2>
          <p className="text-xl md:text-2xl font-black mb-4 md:mb-6 text-[#fe8c00]">
            We prioritize maximum ROI for our partners.
          </p>
          <p className="text-base md:text-xl font-bold mb-8 md:mb-12 text-[#000066]/80 max-w-3xl mx-auto leading-relaxed">
            Every business is unique. Our custom pricing adapts directly to the
            specific needs, scale, and targets of your business, guaranteeing
            optimal results without wasted spend.
          </p>
          <Link
            to="/contact"
            className="inline-block w-full sm:w-auto bg-[#000066] text-white px-8 md:px-12 py-4 md:py-5 font-black uppercase tracking-widest text-base md:text-lg border-4 border-[#000066] shadow-[4px_4px_0_#fe8c00] md:shadow-[8px_8px_0_#fe8c00] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
          >
            Get a Custom Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
