import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Target, Users, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import TestimonialCarousel from "../components/TestimonialCarousel";

const AnimatedDonutChart = () => (
  <div className="relative w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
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
      <span className="text-3xl md:text-4xl font-black text-[#000066]">
        75%
      </span>
      <span className="text-[8px] md:text-[10px] font-bold uppercase tracking-widest text-[#fe8c00]">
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
    <div className="w-full h-[200px] md:h-[300px] flex items-end justify-between gap-2 md:gap-6 z-10 relative border-b-4 border-[#000066] pb-2">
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
            className={`w-full relative border-4 border-[#000066] ${bar.color} flex items-start justify-center pt-2 md:pt-4 overflow-hidden shadow-[2px_2px_0_#000066] md:shadow-[4px_4px_0_#000066]`}
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 + 0.4 }}
              className={`font-black text-lg md:text-3xl ${bar.color === "bg-[#000066]" ? "text-white" : "text-[#000066]"}`}
            >
              {bar.value}
            </motion.span>
          </motion.div>
          <span className="font-bold text-[#000066] uppercase tracking-wider text-[10px] md:text-sm mt-2 md:mt-4">
            {bar.label}
          </span>
        </div>
      ))}
    </div>
  );
};

// ... (Keep your clientResults, testimonials, and processTabs exactly the same)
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

export default function Home() {
  const [currentResult, setCurrentResult] = useState(0);
  const [activeProcessTab, setActiveProcessTab] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentResult((prev) => (prev + 1) % clientResults.length);
    }, 3500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="overflow-hidden">
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes slide { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .animate-slide { display: flex; width: 200%; animation: slide 20s linear infinite; }
        .animate-slide:hover { animation-play-state: paused; }
      `,
        }}
      />

      {/* HERO */}
      <section className="pt-12 md:pt-20 pb-16 md:pb-20 px-4 md:px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-12 items-center">
          <div>
            <div className="inline-block px-3 py-1 bg-[#000066] text-white font-bold text-xs md:text-sm uppercase tracking-widest mb-4 md:mb-6 border-2 border-[#000066]">
              B2B LEAD GENERATION AGENCY
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tighter leading-[1.1] mb-6">
              Close more deals with{" "}
              <span className="text-[#fe8c00]">ROI-focused</span> lead
              acquisition
            </h1>
            <p className="text-lg md:text-xl text-[#000066]/80 mb-8 md:mb-10 font-bold max-w-lg">
              Free up your calendar for the appointments we'll schedule,
              leveraging industry-proven expertise and a result-first approach.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="w-full sm:w-auto text-center justify-center bg-[#000066] text-white px-6 md:px-8 py-4 font-black uppercase tracking-wider flex items-center gap-2 border-2 border-[#000066] shadow-[4px_4px_0_#fe8c00] md:shadow-[6px_6px_0_#fe8c00] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all"
              >
                Book A Call <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>

          <div className="relative h-[350px] md:h-[500px] w-full border-4 border-[#000066] bg-slate-50 p-6 flex items-center justify-center overflow-hidden shadow-[6px_6px_0_#000066] md:shadow-[12px_12px_0_#000066]">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(#000066 2px, transparent 2px)",
                backgroundSize: "30px 30px",
              }}
            ></div>
            <AnimatedDonutChart />
            <div className="absolute bottom-4 left-4 md:bottom-6 md:left-6 bg-white border-4 border-[#000066] p-2 md:p-4 shadow-[4px_4px_0_#000066]">
              <p className="font-black text-2xl md:text-3xl">3X</p>
              <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-[#fe8c00]">
                Growth Target
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y-4 border-[#000066] bg-slate-50 overflow-hidden shadow-[0_4px_0_#000066] md:shadow-[0_8px_0_#000066] relative z-20">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col md:flex-row items-center gap-4 md:gap-6">
          <div className="font-black uppercase tracking-widest text-[#fe8c00] whitespace-nowrap md:border-r-4 border-[#000066] md:pr-6 text-lg md:text-xl">
            Client's Results
          </div>
          <div className="flex-1 w-full relative h-14 md:h-10 overflow-hidden flex items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentResult}
                initial={{ y: 40, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -40, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute w-full flex items-center gap-3 font-bold text-sm sm:text-base md:text-xl"
              >
                <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-[#000066] shrink-0" />
                <span className="truncate">{clientResults[currentResult]}</span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* PROBLEM SOLUTION */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-6 mt-8 md:mt-12">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-6 md:mb-8">
              Lead Generation Services that win clients
            </h2>
            <p className="text-xl md:text-2xl font-black mb-4 md:mb-6 text-[#fe8c00]">
              You Don’t Have To Waste Your Resources Chasing The Wrong Leads.
            </p>
            <p className="text-lg md:text-xl font-bold mb-6">
              There’s A Better Solution.
            </p>
            <div className="space-y-4 md:space-y-6 text-[#000066]/80 font-bold text-base md:text-lg leading-relaxed">
              <p>
                Think of it this way: Would you rather invest in a proven
                appointment setting strategy that could produce results now or
                postpone those results so you can spend your own time and
                resources developing that same strategy?
              </p>
              <p className="font-black text-[#000066]">
                Exactly! You’d choose the proven strategy every time.
              </p>
              <p className="font-black text-lg md:text-xl text-[#000066]">
                Why?
              </p>
              <p>
                Because you know that every opportunity you miss is just another
                opportunity for your competitors, and the more efficient you are
                at booking sales meetings, the faster you can scale your
                company.
              </p>
            </div>
          </div>
          <div className="border-4 border-[#000066] p-8 md:p-10 bg-[#fe8c00] text-white shadow-[8px_8px_0_#000066] md:shadow-[12px_12px_0_#000066] relative">
            <Target className="w-12 h-12 md:w-16 md:h-16 mb-4 md:mb-6 opacity-80" />
            <p className="text-xl md:text-2xl font-black leading-snug uppercase">
              Direct your focus to scaling your business while we handle the
              consistent delivery of high-quality leads for your pipeline.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-16 md:py-24 bg-[#000066] text-white border-y-4 border-[#000066]">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-10 md:mb-16 text-center text-[#fe8c00]">
            What we offer
          </h2>
          <div className="grid md:grid-cols-2 gap-8 md:gap-10">
            <div className="border-4 border-white p-6 md:p-10 bg-[#000066] shadow-[6px_6px_0_#fe8c00] md:shadow-[8px_8px_0_#fe8c00]">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#fe8c00] mb-6 md:mb-8 flex items-center justify-center border-2 md:border-4 border-white">
                <Target className="w-6 h-6 md:w-8 md:h-8 text-[#000066]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase mb-4 text-white">
                B2B Appointment Setting
              </h3>
              <p className="font-bold text-white/80 mb-0 md:mb-8 text-base md:text-lg">
                A-Z process of booking appointments with high lead-to-deal
                potential. Seize new opportunities within the first few weeks.
              </p>
            </div>
            <div className="border-4 border-white p-6 md:p-10 bg-[#000066] shadow-[6px_6px_0_#fe8c00] md:shadow-[8px_8px_0_#fe8c00]">
              <div className="w-12 h-12 md:w-16 md:h-16 bg-[#fe8c00] mb-6 md:mb-8 flex items-center justify-center border-2 md:border-4 border-white">
                <Users className="w-6 h-6 md:w-8 md:h-8 text-[#000066]" />
              </div>
              <h3 className="text-2xl md:text-3xl font-black uppercase mb-4 text-white">
                Sales Development
              </h3>
              <p className="font-bold text-white/80 mb-0 md:mb-8 text-base md:text-lg">
                Let our expert team members handle those meetings and seamlessly
                convert appointments into closed deals for you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-16 md:py-24 max-w-7xl mx-auto px-4 md:px-6">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-4xl md:text-5xl font-black uppercase mb-4">
            How Appointment Setting Works
          </h2>
          <p className="text-lg md:text-xl font-bold text-[#000066]/70 max-w-2xl mx-auto">
            Get around 20 meetings monthly with qualified, warmed-up leads.
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-6 md:gap-8 items-start">
          <div className="w-full lg:w-1/3 flex flex-row lg:flex-col gap-2 md:gap-4 overflow-x-auto pb-4 lg:pb-0 hide-scrollbar">
            {processTabs.map((tab, index) => (
              <button
                key={tab.id}
                onClick={() => setActiveProcessTab(index)}
                className={`shrink-0 w-[80%] lg:w-full text-left px-6 py-4 md:px-8 md:py-5 font-black uppercase tracking-wide border-4 border-[#000066] transition-all text-sm md:text-base ${activeProcessTab === index ? "bg-[#000066] text-white shadow-[4px_4px_0_#fe8c00] md:shadow-[6px_6px_0_#fe8c00]" : "bg-slate-100 text-[#000066]"}`}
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
                className="border-4 border-[#000066] p-6 sm:p-8 lg:p-14 bg-white shadow-[6px_6px_0_#000066] md:shadow-[12px_12px_0_#000066]"
              >
                <h3 className="text-2xl md:text-3xl font-black mb-6 md:mb-8 text-[#000066]">
                  {processTabs[activeProcessTab].heading}
                </h3>
                <div className="space-y-4 md:space-y-6 mb-8 md:mb-10">
                  {processTabs[activeProcessTab].bullets.map((bullet, i) => (
                    <div key={i} className="flex items-start gap-3 md:gap-4">
                      <div className="mt-1 bg-[#fe8c00] rounded-full shrink-0 flex items-center justify-center p-0.5">
                        <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-white" />
                      </div>
                      <p className="text-base md:text-lg font-bold text-[#000066]/80 leading-relaxed">
                        {bullet}
                      </p>
                    </div>
                  ))}
                </div>
                <Link
                  to="/contact"
                  className="inline-block w-full text-center sm:w-auto bg-[#fe8c00] text-white px-6 md:px-10 py-3 md:py-4 font-black uppercase tracking-widest border-2 border-[#000066] shadow-[4px_4px_0_#000066] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all"
                >
                  Get a quote
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* SALES DEV GRAPH */}
      <section className="py-16 md:py-24 bg-slate-50 border-t-4 border-[#000066]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl md:text-5xl font-black uppercase mb-4 md:mb-6">
              Sales Development
            </h2>
            <p className="text-xl md:text-2xl font-black mb-6 md:mb-8 text-[#fe8c00]">
              Now that you have booked appointments, we can also help you
              convert those appointments into deals.
            </p>
            <div className="space-y-4 md:space-y-6 text-[#000066]/80 font-bold text-base md:text-lg leading-relaxed mb-8 md:mb-10">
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
            <Link
              to="/contact"
              className="inline-block w-full sm:w-auto text-center bg-[#000066] text-white px-6 md:px-8 py-3 md:py-4 font-black uppercase tracking-wider border-2 border-[#000066] shadow-[4px_4px_0_#fe8c00] active:translate-y-[2px] active:translate-x-[2px] active:shadow-none transition-all"
            >
              Get a quote
            </Link>
          </div>
          <div className="order-1 lg:order-2 border-4 border-[#000066] p-4 md:p-10 bg-white flex flex-col justify-end h-full min-h-[300px] md:min-h-[450px] shadow-[6px_6px_0_#000066] md:shadow-[12px_12px_0_#000066] relative overflow-hidden">
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "linear-gradient(#000066 2px, transparent 2px), linear-gradient(90deg, #000066 2px, transparent 2px)",
                backgroundSize: "40px 40px",
              }}
            ></div>
            <h4 className="absolute top-4 left-4 md:top-8 md:left-8 font-black uppercase text-lg md:text-2xl text-[#000066] bg-white px-3 md:px-4 py-1 md:py-2 border-2 border-[#000066] z-20 shadow-[2px_2px_0_#fe8c00] md:shadow-[4px_4px_0_#fe8c00]">
              Meetings Booked
            </h4>
            <AnimatedGrowthGraph />
          </div>
        </div>
      </section>

      {/* 3-CARD CAROUSEL TESTIMONIALS */}
      <section className="py-16 md:py-24 border-t-4 border-[#000066] overflow-hidden bg-slate-50">
        <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-6 md:mb-10 leading-tight max-w-7xl mx-auto px-4 md:px-6 text-[#000066]">
          People Love Salesverse, <br className="hidden md:block" />
          <span className="text-[#fe8c00]">
            But Don’t Take Our Word For It…
          </span>
        </h2>
        <div className="max-w-7xl mx-auto w-full">
          <TestimonialCarousel testimonials={testimonials} />
        </div>
      </section>

      {/* PARTNERS & VISION/MISSION */}
      <section className="bg-white overflow-hidden pb-16 md:pb-24 border-t-4 border-[#000066]">
        <div className="py-12 md:py-20 relative max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-black uppercase tracking-widest text-center text-[#000066] mb-10 md:mb-16">
            Our Trusted Partners
          </h2>
          <div className="w-full overflow-hidden px-4 md:px-0">
            <div className="animate-slide items-center gap-8 md:gap-16">
              {[...Array(10), ...Array(10)].map((_, i) => (
                <img
                  key={i}
                  src={`/partners/${(i % 10) + 1}.png`}
                  alt={`Partner ${(i % 10) + 1}`}
                  className="h-8 md:h-20 object-contain opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all shrink-0"
                />
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 border-t-4 border-[#000066] pt-16 md:pt-24">
          <h2 className="text-4xl md:text-5xl font-black uppercase text-center mb-10 md:mb-16 text-[#fe8c00]">
            We’re here to help you grow
          </h2>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 text-left">
            <div className="border-4 border-[#fe8c00] p-6 md:p-10 bg-[#000066] shadow-[6px_6px_0_#fe8c00] md:shadow-[8px_8px_0_#fe8c00]">
              <h3 className="text-2xl md:text-3xl font-black mb-4 text-[#fe8c00] uppercase">
                Our Vision
              </h3>
              <h4 className="text-lg md:text-xl font-black mb-4 text-white">
                A World Where Business Growth Flows Effortlessly
              </h4>
              <p className="text-white/80 leading-relaxed font-bold text-sm md:text-base">
                Picture a world where expanding your business feels as
                effortless as a serene sail on calm waters. That's the future
                we're dedicated to realizing. We believe that every business,
                regardless of its size, deserves seamless opportunities for
                growth, devoid of the usual obstacles and challenges.
              </p>
            </div>
            <div className="border-4 border-[#000066] p-6 md:p-10 bg-white text-[#000066] shadow-[6px_6px_0_#000066] md:shadow-[8px_8px_0_#000066]">
              <h3 className="text-2xl md:text-3xl font-black mb-4 uppercase text-[#000066]">
                Our Mission
              </h3>
              <h4 className="text-lg md:text-xl font-black mb-4 text-[#000066]">
                Empowering Your Growth with Impactful Solutions
              </h4>
              <p className="text-[#000066]/80 leading-relaxed font-bold text-sm md:text-base">
                More than just a statement, it's our unwavering commitment to
                making a significant impact. We're dedicated to providing
                solutions that not only work but drive substantial growth for
                our clients. Consider it our assurance to deliver strategies
                that leave a lasting imprint.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-32 bg-slate-50 max-w-full px-4 md:px-6 text-center border-t-4 border-[#000066]">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-6 md:mb-8 leading-tight text-[#000066]">
            If you’re looking to take your B2B sales to the next level and kick
            the demand for your product into gear...
          </h2>
          <p className="text-lg md:text-xl font-bold mb-8 md:mb-10 text-[#000066]/70">
            We prioritize maximum ROI for our partners. Our custom pricing
            adapts to the unique needs of your business.
          </p>
          <Link
            to="/contact"
            className="inline-block w-full sm:w-auto bg-[#fe8c00] text-white px-8 md:px-12 py-4 md:py-5 font-black uppercase tracking-widest text-base md:text-lg border-4 border-[#000066] shadow-[4px_4px_0_#000066] md:shadow-[8px_8px_0_#000066] active:translate-y-[4px] active:translate-x-[4px] active:shadow-none transition-all"
          >
            Get a quote
          </Link>
        </div>
      </section>
    </div>
  );
}
