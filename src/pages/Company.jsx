import React from "react";

export default function Company() {
  return (
    <section className="py-32 bg-slate-50 min-h-[70vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 w-full">
        <h2 className="text-5xl font-black uppercase text-center mb-16 text-[#000066]">
          We’re here to help you grow
        </h2>
        <div className="grid lg:grid-cols-2 gap-12 text-left">
          <div className="border-4 border-[#fe8c00] p-10 bg-[#000066] shadow-[8px_8px_0_#fe8c00]">
            <h3 className="text-3xl font-black mb-4 text-[#fe8c00] uppercase">
              Our Vision
            </h3>
            <h4 className="text-xl font-black mb-4 text-white">
              A World Where Business Growth Flows Effortlessly
            </h4>
            <p className="text-white/80 leading-relaxed font-bold">
              Picture a world where expanding your business feels as effortless
              as a serene sail on calm waters. That's the future we're dedicated
              to realizing. We believe that every business, regardless of its
              size, deserves seamless opportunities for growth, devoid of the
              usual obstacles and challenges. We're not just dreaming; we're
              actively shaping this reality, one innovative solution at a time.
            </p>
          </div>
          <div className="border-4 border-[#000066] p-10 bg-white text-[#000066] shadow-[8px_8px_0_#000066]">
            <h3 className="text-3xl font-black mb-4 uppercase text-[#000066]">
              Our Mission
            </h3>
            <h4 className="text-xl font-black mb-4 text-[#000066]">
              Empowering Your Growth with Impactful Solutions
            </h4>
            <p className="text-[#000066]/80 leading-relaxed font-bold">
              More than just a statement, it's our unwavering commitment to
              making a significant impact. We're dedicated to providing
              solutions that not only work but drive substantial growth for our
              clients. Consider it our assurance to deliver strategies that
              leave a lasting imprint, enabling businesses not only to grow but
              to thrive.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
