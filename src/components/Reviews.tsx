import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { REVIEWS } from '../data';
import SectionHeader from './SectionHeader';

export default function Reviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;

    const slideTimer = setInterval(() => {
      handleNext();
    }, 5000);

    return () => clearInterval(slideTimer);
  }, [currentIndex, autoplay]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  // Get active indices to display on desktop (3 visible cards)
  const getVisibleIndices = () => {
    const indices = [];
    for (let i = 0; i < 3; i++) {
      indices.push((currentIndex + i) % REVIEWS.length);
    }
    return indices;
  };

  const platformRatings = [
    { network: 'Google', rating: '⭐ 4.3 / 5' },
    { network: 'Justdial', rating: '⭐ 4.2 / 5' },
    { network: 'OYO', rating: '⭐ 4.1 / 5' },
    { network: 'Booking.com', rating: '⭐ 10 / 10' }
  ];

  return (
    <section 
      id="reviews" 
      className="py-20 md:py-28 bg-brand-sage relative px-4"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <SectionHeader 
          tag="GUEST LOVE"
          title="Don't Take Our Word For It"
          subtitle="⭐ 4.3/5 Average · 400+ Verified Reviews Across Google, Justdial & Booking.com"
        />

        {/* Carousel Container */}
        <div 
          className="relative mt-12 px-2 max-w-6xl mx-auto"
          onMouseEnter={() => setAutoplay(false)}
          onMouseLeave={() => setAutoplay(true)}
        >
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute -left-2 md:-left-12 top-1/2 -translate-y-1/2 z-20 text-brand-green hover:text-brand-gold bg-white hover:bg-neutral-50 shadow-md border border-brand-border p-3 rounded-full cursor-pointer transition-all duration-200"
            aria-label="Previous Review"
          >
            <ChevronLeft size={20} className="stroke-[2.5]" />
          </button>

          {/* Cards Frame */}
          <div className="overflow-hidden py-4">
            {/* Desktop View: 3 cards centered */}
            <div className="hidden md:grid grid-cols-3 gap-6">
              {getVisibleIndices().map((idx) => {
                const rev = REVIEWS[idx];
                return (
                  <motion.div
                    key={rev.id}
                    layoutId={`review-${rev.id}`}
                    initial={{ opacity: 0.8, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md border border-brand-border/30 flex flex-col justify-between min-h-[250px]"
                  >
                    <div>
                      {/* Gold Star row */}
                      <div className="flex gap-1 text-brand-gold mb-3">
                        {Array.from({ length: rev.stars }).map((_, i) => (
                          <Star key={i} size={15} className="fill-brand-gold stroke-none" />
                        ))}
                      </div>
                      <p className="font-accent italic text-brand-charcoal text-sm leading-relaxed mb-6 font-light">
                        {rev.text}
                      </p>
                    </div>

                    <div className="flex items-center justify-between border-t border-brand-border/40 pt-4 mt-auto">
                      <span className="font-sans font-bold text-xs text-brand-green uppercase tracking-wider">
                        {rev.name}
                      </span>
                      <span className="font-sans text-[10px] font-semibold text-brand-gold bg-brand-cream px-2.5 py-1 rounded-full uppercase tracking-wider">
                        {rev.platform}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile View: 1 active card with fade transition */}
            <div className="block md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-brand-border/30 flex flex-col justify-between min-h-[240px]"
                >
                  <div>
                    <div className="flex gap-1 text-brand-gold mb-3.5">
                      {Array.from({ length: REVIEWS[currentIndex].stars }).map((_, i) => (
                        <Star key={i} size={14} className="fill-brand-gold stroke-none" />
                      ))}
                    </div>
                    <p className="font-accent italic text-brand-charcoal text-sm leading-relaxed mb-5 font-light">
                      {REVIEWS[currentIndex].text}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-brand-border/40 pt-4">
                    <span className="font-sans font-bold text-xs text-brand-green uppercase tracking-wider">
                      {REVIEWS[currentIndex].name}
                    </span>
                    <span className="font-sans text-[10px] uppercase font-bold text-brand-gold bg-brand-cream px-2.5 py-1 rounded-full">
                      {REVIEWS[currentIndex].platform}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute -right-2 md:-right-12 top-1/2 -translate-y-1/2 z-20 text-brand-green hover:text-brand-gold bg-white hover:bg-neutral-50 shadow-md border border-brand-border p-3 rounded-full cursor-pointer transition-all duration-200"
            aria-label="Next Review"
          >
            <ChevronRight size={20} className="stroke-[2.5]" />
          </button>
        </div>

        {/* Bullet Indicator dots on Mobile */}
        <div className="flex justify-center gap-1.5 mt-6 md:hidden">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                currentIndex === i ? 'w-5 bg-brand-gold' : 'w-2 bg-brand-border'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Row of Platform Rating Badges */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 border-t border-brand-border/50 pt-10"
        >
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-10">
            {platformRatings.map((plat) => (
              <div 
                key={plat.network}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white shadow-sm border border-brand-border/10 flex-1 min-w-[140px] max-w-[200px]"
              >
                <div className="flex flex-col text-center">
                  <span className="font-sans font-bold text-xs md:text-sm text-brand-green tracking-wide">
                    {plat.network}
                  </span>
                  <span className="font-sans text-[11px] md:text-xs font-semibold text-brand-gold mt-0.5">
                    {plat.rating}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
