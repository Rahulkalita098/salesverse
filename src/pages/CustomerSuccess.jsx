import React from "react";
import { CheckCircle2 } from "lucide-react";
import TestimonialCarousel from "../components/TestimonialCarousel";

const clientResults = [
  "Secured 16 appointments in 2 months for HR Integration Services.",
  "Generated $60k in ARR for a SaaS Company.",
  "Achieved 3X Growth for a Video Production Agency.",
  "Acquired 9 clients in 3 months for an Insurance Company.",
];

const testimonials = [
  {
    quote:
      "We only work with companies that are result-driven, and Salesverse is one of them. They exceeded my expectations.",
    name: "Rina Yadav",
    title: "Co Founder",
  },
  {
    quote:
      "Salesverse understands what we do in a much better way. So glad we chose to partner with them.",
    name: "Shridhar Perumal",
    title: "Founder Member",
  },
  {
    quote:
      "We’ve been able to expand our client base and increase our revenue. We booked our first few clients within two months.",
    name: "Pratish Kumar",
    title: "Founder",
  },
  {
    quote:
      "The ROI we've seen in just 3 months is staggering. Salesverse truly delivers on their promises.",
    name: "Amit Sharma",
    title: "CEO",
  },
  {
    quote:
      "Our calendar is completely booked. The lead quality is exceptionally high compared to others.",
    name: "Sarah Jenkins",
    title: "VP of Sales",
  },
  {
    quote:
      "They took the time to understand our complex ICP. The appointments are spot on.",
    name: "David Chen",
    title: "Director",
  },
  {
    quote:
      "A game-changer for our outbound strategy. Highly recommend their appointment setting.",
    name: "Priya Patel",
    title: "CMO",
  },
  {
    quote:
      "Professional, transparent, and most importantly, effective. Our pipeline has never looked better.",
    name: "Michael Ross",
    title: "Managing Partner",
  },
  {
    quote:
      "Salesverse scaled our outreach without losing the personalized touch. Brilliant execution.",
    name: "Elena Rodriguez",
    title: "Head of Growth",
  },
  {
    quote:
      "The automated dashboards and constant communication make them feel like an in-house team.",
    name: "James Wilson",
    title: "Founder",
  },
];

export default function CustomerSuccess() {
  return (
    <div>
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes slide { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-slide { display: flex; width: 200%; animation: slide 20s linear infinite; }
      `,
        }}
      />
      <section className="border-b-4 border-[#000066] bg-[#fe8c00] overflow-hidden shadow-[0_8px_0_#000066] relative z-20">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center gap-6">
          <div className="font-black uppercase tracking-widest text-white whitespace-nowrap border-r-4 border-[#000066] pr-6 text-xl">
            Client's Results
          </div>
          <div className="flex-1 w-full relative overflow-hidden flex items-center">
            <div className="animate-slide flex gap-12 whitespace-nowrap">
              {[...clientResults, ...clientResults].map((res, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 font-bold text-lg md:text-xl text-[#000066]"
                >
                  <CheckCircle2 className="w-6 h-6 text-white shrink-0" />
                  <span>{res}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REPLACED WITH THE NEW CAROUSEL */}
      <section className="py-24 border-b-4 border-[#000066] bg-slate-50 overflow-hidden min-h-[60vh]">
        <h2 className="text-5xl font-black uppercase text-center mb-10 leading-tight max-w-7xl mx-auto px-6 text-[#000066]">
          People Love Salesverse, <br />
          <span className="text-[#fe8c00]">
            But Don’t Take Our Word For It…
          </span>
        </h2>

        <div className="max-w-7xl mx-auto">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>
    </div>
  );
}
