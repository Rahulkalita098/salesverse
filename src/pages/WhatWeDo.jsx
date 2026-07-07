import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Target, Users, ArrowRight, Rocket } from "lucide-react";

const AnimatedDonutChart = () => (
  <div className="relative w-64 h-64 flex items-center justify-center">
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full transform -rotate-90 drop-shadow-2xl"
    >
      <circle
        cx="50"
        cy="50"
        r="40"
        stroke="#000066"
        strokeWidth="16"
        fill="transparent"
        className="opacity-10"
      />
      <motion.circle
        initial={{ strokeDasharray: "0 251.2" }}
        animate={{ strokeDasharray: "188.4 251.2" }}
        transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
        cx="50"
        cy="50"
        r="40"
        stroke="#fe8c00"
        strokeWidth="16"
        fill="transparent"
        strokeLinecap="butt"
      />
      <circle
        cx="50"
        cy="50"
        r="28"
        stroke="#000066"
        strokeWidth="2"
        fill="transparent"
        className="opacity-20"
      />
    </svg>
    <div className="absolute flex flex-col items-center justify-center">
      <span className="text-4xl font-black text-[#000066]">75%</span>
      <span className="text-[10px] font-bold uppercase tracking-widest text-[#fe8c00]">
        Close Rate
      </span>
    </div>
  </div>
);

const AnimatedGrowthGraph = () => {
  const bars = [
    { height: "20%", value: "4", label: "Wk 1", color: "bg-white" },
    { height: "45%", value: "9", label: "Wk 2", color: "bg-white" },
    { height: "70%", value: "15", label: "Wk 3", color: "bg-[#000066]" },
    { height: "100%", value: "20+", label: "Wk 4", color: "bg-[#fe8c00]" },
  ];
  return (
    <div className="w-full h-[300px] flex items-end justify-between gap-3 md:gap-6 z-10 relative border-b-4 border-[#000066] pb-2">
      {bars.map((bar, i) => (
        <div
          key={i}
          className="flex-1 flex flex-col items-center justify-end h-full"
        >
          <motion.div
            initial={{ height: "0%" }}
            whileInView={{ height: bar.height }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.7,
              delay: i * 0.15,
              type: "spring",
              bounce: 0.3,
            }}
            className={`w-full relative border-4 border-[#000066] ${bar.color} flex items-start justify-center pt-4 overflow-hidden shadow-[4px_4px_0_#000066]`}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 + 0.4 }}
              className={`font-black text-xl md:text-3xl ${bar.color === "bg-[#000066]" ? "text-white" : "text-[#000066]"}`}
            >
              {bar.value}
            </motion.span>
          </motion.div>
          <span className="font-bold text-[#000066] uppercase tracking-wider text-sm mt-4">
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
};

const processTabs = [
  {
    id: "validation",
    title: "Market fit validation",
    heading: "Testing hypotheses and validating your idea",
    bullets: [
      "Based on your ICP and research data, we develop foundational outreach strategies.",
      "We identify potential sales opportunities and schedule initial quick chats.",
      "Our team analyzes feedback to ensure your offering resonates with the market.",
    ],
  },
  {
    id: "research",
    title: "Lead research",
    heading: "Building a highly targeted prospect list",
    bullets: [
      "We manually source and verify decision-makers that perfectly match your criteria.",
      "Deep-dive research ensures our messaging hits their specific pain points.",
      "We filter out the noise so you only speak to highly qualified targets.",
    ],
  },
  {
    id: "outreach",
    title: "Multichannel outreach",
    heading: "Designing and launching tailored campaigns",
    bullets: [
      "We prepare catchy templates for personalized emails and LinkedIn messages.",
      "Our tech experts optimize deliverability by configuring and warming up mailboxes.",
      "We constantly monitor vital metrics and adjust the strategy in real-time.",
    ],
  },
  {
    id: "scheduling",
    title: "Appointment scheduling",
    heading: "Booking meetings with ready-to-buy leads",
    bullets: [
      "As our team connects with responsive leads, we seamlessly arrange calls using scheduling tools like Calendly.",
      "Whether it's sending gentle reminders before appointments or conducting follow-ups after meetings, we handle it all.",
      "Our commitment is to help you book as many appointments as possible.",
    ],
  },
];

export default function WhatWeDo() {
  const [activeProcessTab, setActiveProcessTab] = useState(0);

  return (
    <div>
      <section className="pt-20 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-[#000066] text-white font-bold text-xs uppercase tracking-widest mb-6 border-2 border-[#000066]">
              B2B LEAD GENERATION AGENCY
            </div>
            <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-6">
              Close more deals with{" "}
              <span className="text-[#fe8c00]">ROI-focused</span> lead
              acquisition
            </h1>
            <p className="text-xl text-[#000066]/80 mb-10 font-bold max-w-lg">
              Free up your calendar for the appointments we'll schedule,
              leveraging industry-proven expertise and a result-first approach.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="bg-[#000066] text-white px-8 py-4 font-black uppercase tracking-wider flex items-center gap-2 border-2 border-[#000066] shadow-[6px_6px_0_#fe8c00] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-[4px_4px_0_#fe8c00] active:shadow-none transition-all">
                Book A Call <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="relative h-[500px] w-full border-4 border-[#000066] bg-slate-50 p-6 flex items-center justify-center overflow-hidden shadow-[12px_12px_0_#000066]">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(#000066 2px, transparent 2px)",
                backgroundSize: "30px 30px",
              }}
            ></div>
            <AnimatedDonutChart />
            <div className="absolute bottom-6 left-6 bg-white border-4 border-[#000066] p-4 shadow-[4px_4px_0_#000066]">
              <p className="font-black text-3xl">3X</p>
              <p className="text-xs font-black uppercase tracking-widest text-[#fe8c00]">
                Growth Target
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6 border-t-4 border-[#000066]">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black uppercase tracking-tight mb-8">
              Lead Generation Services that win clients
            </h2>
            <p className="text-2xl font-black mb-6 text-[#fe8c00]">
              You Don’t Have To Waste Your Resources Chasing The Wrong Leads.
            </p>
            <p className="text-xl font-bold mb-6">There’s A Better Solution.</p>
            <div className="space-y-6 text-[#000066]/80 font-bold text-lg leading-relaxed">
              <p>
                Think of it this way: Would you rather invest in a proven
                appointment setting strategy that could produce results now or
                postpone those results so you can spend your own time and
                resources developing that same strategy?
              </p>
              <p className="font-black text-[#000066]">
                Exactly! You’d choose the proven strategy every time.
              </p>
              <p className="font-black text-xl text-[#000066]">Why?</p>
              <p>
                Because you know that every opportunity you miss is just another
                opportunity for your competitors, and the more efficient you are
                at booking sales meetings, the faster you can scale your
                company.
              </p>
            </div>
          </div>
          <div className="border-4 border-[#000066] p-10 bg-[#fe8c00] text-white shadow-[12px_12px_0_#000066] relative">
            <Target className="w-16 h-16 mb-6 opacity-80" />
            <p className="text-2xl font-black leading-snug uppercase">
              Direct your focus to scaling your business while we handle the
              consistent delivery of high-quality leads for your pipeline.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#000066] text-white border-y-4 border-[#000066]">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-black uppercase mb-16 text-center text-[#fe8c00]">
            What we offer
          </h2>
          <div className="grid md:grid-cols-2 gap-10">
            <div className="border-4 border-white p-10 bg-[#000066] shadow-[8px_8px_0_#fe8c00] hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-[#fe8c00] mb-8 flex items-center justify-center border-4 border-white">
                <Target className="w-8 h-8 text-[#000066]" />
              </div>
              <h3 className="text-3xl font-black uppercase mb-4 text-white">
                B2B Appointment Setting
              </h3>
              <p className="font-bold text-white/80 mb-8 text-lg">
                A-Z process of booking appointments with high lead-to-deal
                potential. Seize new opportunities within the first few weeks.
              </p>
              <a
                href="#"
                className="font-black flex items-center gap-2 uppercase tracking-wide text-[#fe8c00] hover:text-white"
              >
                Learn more <ArrowRight className="w-5 h-5" />
              </a>
            </div>
            <div className="border-4 border-white p-10 bg-[#000066] shadow-[8px_8px_0_#fe8c00] hover:-translate-y-2 transition-transform">
              <div className="w-16 h-16 bg-[#fe8c00] mb-8 flex items-center justify-center border-4 border-white">
                <Users className="w-8 h-8 text-[#000066]" />
              </div>
              <h3 className="text-3xl font-black uppercase mb-4 text-white">
                Sales Development
              </h3>
              <p className="font-bold text-white/80 mb-8 text-lg">
                Let our expert team members handle those meetings and seamlessly
                convert appointments into closed deals for you.
              </p>
              <a
                href="#"
                className="font-black flex items-center gap-2 uppercase tracking-wide text-[#fe8c00] hover:text-white"
              >
                Learn more <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black uppercase mb-4">
            How Appointment Setting Works
          </h2>
          <p className="text-xl font-bold text-[#000066]/70 max-w-2xl mx-auto">
            Get around 20 meetings monthly with qualified, warmed-up leads.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <div className="w-full lg:w-1/3 flex flex-col gap-4">
            {processTabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveProcessTab(index)}
                className={`w-full text-left px-8 py-5 font-black uppercase tracking-wide border-4 border-[#000066] transition-all ${activeProcessTab === index ? "bg-[#000066] text-white shadow-[6px_6px_0_#fe8c00] translate-x-1" : "bg-slate-100 text-[#000066] hover:bg-slate-200 shadow-none"}`}
              >
                {tab.title}
              </button>
            ))}
          </div>
          <div className="w-full lg:w-2/3">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProcessTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="border-4 border-[#000066] p-10 lg:p-14 bg-white shadow-[12px_12px_0_#000066]"
              >
                <h3 className="text-3xl font-black mb-8 text-[#000066]">
                  {processTabs[activeProcessTab].heading}
                </h3>
                <div className="space-y-6 mb-10">
                  {processTabs[activeProcessTab].bullets.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-4">
                      <div className="mt-1 bg-[#fe8c00] rounded-full shrink-0 flex items-center justify-center p-0.5">
                        <CheckCircle2 className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-lg font-bold text-[#000066]/80 leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
                <button className="bg-[#fe8c00] text-white px-10 py-4 font-black uppercase tracking-widest border-2 border-[#000066] shadow-[4px_4px_0_#000066] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all">
                  Get a quote
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50 border-t-4 border-[#000066]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-5xl font-black uppercase mb-6">
              Sales Development
            </h2>
            <p className="text-2xl font-black mb-8 text-[#fe8c00]">
              Now that you have booked appointments, we can also help you
              convert those appointments into deals.
            </p>
            <div className="space-y-6 text-[#000066]/80 font-bold text-lg leading-relaxed mb-10">
              <p>
                Customer onboarding takes it one step further by providing
                bottom-of-the-funnel services. Not only will our team set
                appointments, but they will also assist in closing deals for
                your company.
              </p>
              <p>
                Not all sales agencies offer customer onboarding services. With
                our expertise in deal closing and comprehensive support, we
                stand out as your ideal partner for turning appointments into
                deals.
              </p>
            </div>
            <button className="bg-[#000066] text-white px-8 py-4 font-black uppercase tracking-wider border-2 border-[#000066] shadow-[4px_4px_0_#fe8c00] hover:translate-y-[2px] hover:translate-x-[2px] hover:shadow-none transition-all">
              Get a quote
            </button>
          </div>
          <div className="border-4 border-[#000066] p-10 bg-white flex flex-col justify-end h-full min-h-[450px] shadow-[12px_12px_0_#000066] relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(#000066 2px, transparent 2px), linear-gradient(90deg, #000066 2px, transparent 2px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <h4 className="absolute top-8 left-8 font-black uppercase text-2xl text-[#000066] bg-white px-4 py-2 border-2 border-[#000066] z-20 shadow-[4px_4px_0_#fe8c00]">
              Meetings Booked
            </h4>
            <AnimatedGrowthGraph />
          </div>
        </div>
      </section>
    </div>
  );
}
