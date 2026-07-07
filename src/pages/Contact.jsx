import React, { useState } from "react";
import { Phone, Mail, MapPin, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState("idle");

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus("submitting");

    setTimeout(() => {
      setFormStatus("success");
      setTimeout(() => setFormStatus("idle"), 4000);
    }, 1500);
  };

  return (
    <section className="py-16 md:py-32 min-h-[85vh] flex items-center bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10 md:gap-12 w-full items-stretch">
        {/* LEFT SIDE: Dark Background Info Card */}
        <div className="border-4 border-[#000066] p-8 md:p-12 bg-[#000066] shadow-[6px_6px_0_#fe8c00] md:shadow-[12px_12px_0_#fe8c00] flex flex-col justify-center relative overflow-hidden">
          {/* Decorative background grid pattern for the dark side */}
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)",
              backgroundSize: "30px 30px",
            }}
          ></div>

          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-4 md:mb-6 text-white">
              Let's Talk.
            </h2>
            <p className="text-xl md:text-2xl font-bold mb-8 md:mb-12 text-[#fe8c00]">
              Start filling your pipeline today.
            </p>

            <div className="space-y-4 md:space-y-6 font-black text-lg md:text-xl">
              <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 border-4 border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#fe8c00] transition-colors">
                <Phone className="w-8 h-8 md:w-10 md:h-10 text-[#fe8c00]" />
                <span className="text-white truncate">+91 9372944370</span>
              </div>
              <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 border-4 border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#fe8c00] transition-colors">
                <Mail className="w-8 h-8 md:w-10 md:h-10 text-[#fe8c00]" />
                <span className="text-white truncate">mansi@salesverse.co</span>
              </div>
              <div className="flex items-center gap-4 md:gap-6 p-4 md:p-6 border-4 border-white/20 bg-white/5 hover:bg-white/10 hover:border-[#fe8c00] transition-colors">
                <MapPin className="w-8 h-8 md:w-10 md:h-10 text-[#fe8c00]" />
                <span className="text-white truncate">Mumbai, India</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE: White Background Form Card */}
        <div className="border-4 border-[#000066] p-8 md:p-12 bg-white shadow-[6px_6px_0_#000066] md:shadow-[12px_12px_0_#000066] relative overflow-hidden min-h-[450px] md:min-h-[500px] flex flex-col justify-center">
          {formStatus === "success" ? (
            <div className="text-center text-[#000066] space-y-4 animate-fade-in">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-[#fe8c00] rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 border-4 border-[#000066] shadow-[4px_4px_0_#000066]">
                <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-white" />
              </div>
              <h3 className="text-3xl md:text-4xl font-black uppercase">
                Message Sent!
              </h3>
              <p className="font-bold text-base md:text-lg text-[#000066]/80">
                We'll be in touch with you shortly.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="transition-opacity duration-300 w-full"
            >
              <h3 className="text-2xl md:text-3xl font-black uppercase text-[#000066] mb-6 md:mb-8">
                Send a Message
              </h3>
              <div className="space-y-4 md:space-y-6">
                <input
                  required
                  type="text"
                  placeholder="FULL NAME"
                  className="w-full p-4 font-bold border-4 border-[#000066] outline-none focus:border-[#fe8c00] text-[#000066] placeholder:text-[#000066]/40 bg-slate-50 transition-colors"
                />
                <input
                  required
                  type="email"
                  placeholder="WORK EMAIL"
                  className="w-full p-4 font-bold border-4 border-[#000066] outline-none focus:border-[#fe8c00] text-[#000066] placeholder:text-[#000066]/40 bg-slate-50 transition-colors"
                />
                <textarea
                  required
                  placeholder="TELL US ABOUT YOUR GOALS..."
                  rows="4"
                  className="w-full p-4 font-bold border-4 border-[#000066] outline-none focus:border-[#fe8c00] resize-none text-[#000066] placeholder:text-[#000066]/40 bg-slate-50 transition-colors"
                ></textarea>

                <button
                  type="submit"
                  disabled={formStatus === "submitting"}
                  className={`w-full bg-[#fe8c00] text-white px-6 md:px-8 py-4 md:py-5 font-black uppercase tracking-wider border-4 border-[#000066] shadow-[4px_4px_0_#000066] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all ${formStatus === "submitting" ? "opacity-70 cursor-not-allowed" : "hover:bg-[#000066] hover:shadow-[4px_4px_0_#fe8c00]"}`}
                >
                  {formStatus === "submitting"
                    ? "Sending..."
                    : "Submit Inquiry"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
