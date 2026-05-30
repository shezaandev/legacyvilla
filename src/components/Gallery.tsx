import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, MessageSquare } from 'lucide-react';
import { GALLERY_ITEMS } from '../data';
import SectionHeader from './SectionHeader';

type CategoryType = 'all' | 'pool' | 'bedrooms' | 'dining' | 'views' | 'common';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [selectedImgIndex, setSelectedImgIndex] = useState<number | null>(null);

  // Tabs layout
  const tabs: { label: string; value: CategoryType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Pool & Garden', value: 'pool' },
    { label: 'Bedrooms', value: 'bedrooms' },
    { label: 'Dining & Kitchen', value: 'dining' },
    { label: 'Views', value: 'views' },
    { label: 'Common Areas', value: 'common' }
  ];

  // Filter items
  const filteredItems = activeCategory === 'all'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter(it => it.category === activeCategory);

  const openLightbox = (imgUrl: string) => {
    const indexInFiltered = filteredItems.findIndex(it => it.image === imgUrl);
    if (indexInFiltered !== -1) {
      setSelectedImgIndex(indexInFiltered);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImgIndex !== null) {
      setSelectedImgIndex(prev => (prev === null || prev === 0 ? filteredItems.length - 1 : prev - 1));
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedImgIndex !== null) {
      setSelectedImgIndex(prev => (prev === null || prev === filteredItems.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="gallery" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery titles */}
        <SectionHeader 
          tag="GALLERY"
          title="See It to Believe It"
          subtitle="Every corner of Legacy Villa is designed to delight. Sift through our actual corners."
        />

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 md:gap-3 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              onClick={() => {
                setActiveCategory(tab.value);
                setSelectedImgIndex(null); // Reset index
              }}
              className={`px-5 py-2 rounded-full font-sans text-xs md:text-sm font-semibold tracking-wider transition-all duration-300 border ${
                activeCategory === tab.value
                  ? 'bg-brand-gold text-white border-brand-gold shadow-md'
                  : 'bg-brand-cream/40 text-brand-charcoal border-brand-border/40 hover:bg-brand-sage hover:text-brand-green'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Masonry / Grid */}
        <motion.div 
          layout
          className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => openLightbox(item.image)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl shadow-sm border border-brand-border/20 aspect-[4/3]"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-[4s] group-hover:scale-105"
                />
                
                {/* Elegant overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                  <span className="text-[10px] text-brand-gold font-bold uppercase tracking-widest leading-none mb-1">
                    {item.category === 'pool' ? 'Pool & Garden' : item.category}
                  </span>
                  <h5 className="font-serif text-white font-medium text-sm md:text-base leading-snug">
                    {item.title}
                  </h5>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Dynamic Walkthrough Video CTA Block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-brand-cream border border-brand-border/70 rounded-2xl p-8 text-center max-w-2xl mx-auto space-y-5 shadow-sm"
        >
          <h4 className="font-serif text-xl md:text-2xl font-medium text-brand-green">
            Want a Private Master-Class Tour?
          </h4>
          <p className="font-sans text-brand-muted text-sm md:text-base leading-relaxed">
            WhatsApp us right now and we'll send you an HD video walkthrough showing every pristine bedroom, balcony scenery, and living space.
          </p>
          <a
            href="https://wa.me/919960976955"
            target="_blank"
            referrerPolicy="no-referrer"
            className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-sm font-bold tracking-wider px-6 py-3 rounded-full transition-transform hover:scale-[1.03] active:scale-95 shadow-md"
          >
            <MessageSquare size={16} className="fill-white stroke-none" />
            <span>DISPATCH VIDEO TOUR VIA WHATSAPP</span>
          </a>
        </motion.div>

      </div>

      {/* Pure React Lightbox Component */}
      <AnimatePresence>
        {selectedImgIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex flex-col items-center justify-center p-4"
            onClick={() => setSelectedImgIndex(null)}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedImgIndex(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 cursor-pointer transition-colors"
              aria-label="Close lightbox"
            >
              <X size={28} />
            </button>

            {/* Lightbox Central Media */}
            <div className="relative max-w-5xl max-h-[80vh] flex items-center justify-center">
              {/* Prev Button */}
              <button
                onClick={handlePrev}
                className="absolute -left-4 md:-left-16 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full cursor-pointer transition-all"
                aria-label="Previous image"
              >
                <ChevronLeft size={24} />
              </button>

              <motion.img
                key={selectedImgIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                src={filteredItems[selectedImgIndex].image}
                alt={filteredItems[selectedImgIndex].title}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl border border-white/10"
              />

              {/* Next Button */}
              <button
                onClick={handleNext}
                className="absolute -right-4 md:-right-16 text-white/50 hover:text-white bg-white/10 hover:bg-white/20 p-3 rounded-full cursor-pointer transition-all"
                aria-label="Next image"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Bottom info banner */}
            <div className="mt-4 text-center text-white/90 select-none">
              <h5 className="font-serif text-lg font-medium">{filteredItems[selectedImgIndex].title}</h5>
              <p className="font-sans text-xs text-white/50 mt-1 uppercase tracking-widest">
                Image {selectedImgIndex + 1} of {filteredItems.length} · {filteredItems[selectedImgIndex].category}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
