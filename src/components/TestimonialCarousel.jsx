import React, { useState, useEffect } from "react";

export default function TestimonialCarousel({ testimonials }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardsToShow, setCardsToShow] = useState(3);

  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth < 768) setCardsToShow(1);
      else if (window.innerWidth < 1024) setCardsToShow(2);
      else setCardsToShow(3);
    };
    updateCardsToShow();
    window.addEventListener("resize", updateCardsToShow);
    return () => window.removeEventListener("resize", updateCardsToShow);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - cardsToShow);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(timer);
  }, [maxIndex]);

  return (
    <div className="overflow-hidden w-full py-6 md:py-10 px-2 md:px-4">
      <div
        className="flex gap-4 md:gap-8 transition-transform duration-700 ease-in-out"
        style={{
          transform: `translateX(-${currentIndex * (100 / cardsToShow)}%)`,
        }}
      >
        {testimonials.map((test, i) => (
          <div
            key={i}
            className="shrink-0 border-4 border-[#000066] p-6 md:p-8 flex flex-col justify-between shadow-[4px_4px_0_#000066] md:shadow-[8px_8px_0_#000066] bg-white relative whitespace-normal min-h-[300px] md:min-h-[350px]"
            style={{
              width:
                cardsToShow === 1
                  ? `100%`
                  : `calc(${100 / cardsToShow}% - ${((cardsToShow - 1) * 32) / cardsToShow}px)`,
            }}
          >
            <div className="absolute -top-5 -left-5 md:-top-6 md:-left-6 bg-[#fe8c00] w-10 h-10 md:w-12 md:h-12 flex items-center justify-center border-4 border-[#000066] text-white font-black text-2xl md:text-3xl font-serif">
              "
            </div>
            <p className="text-base md:text-lg font-bold leading-relaxed mb-6 md:mb-8 mt-4 text-[#000066]">
              "{test.quote}"
            </p>
            <div className="border-t-4 border-[#000066] pt-4 md:pt-6 mt-auto">
              <h4 className="font-black uppercase tracking-wide text-lg md:text-xl text-[#000066]">
                {test.name}
              </h4>
              <p className="text-[#fe8c00] text-sm md:text-base font-black">
                {test.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
