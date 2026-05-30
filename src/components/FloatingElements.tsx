import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, PhoneCall } from 'lucide-react';

export default function FloatingElements() {
  const [showBookTab, setShowBookTab] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Display vertical book tab only when scrolled past hero (approx height of 750px or screen height)
      if (window.scrollY > window.innerHeight - 100) {
        setShowBookTab(true);
      } else {
        setShowBookTab(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* 1. Green Circular WhatsApp Icon in bottom-right with custom-pulse shadow */}
      <a
        href="https://wa.me/919960976955"
        target="_blank"
        referrerPolicy="no-referrer"
        className="fixed bottom-6 right-6 z-40 w-14 h-14 bg-emerald-600 hover:bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 active:scale-95 transition-transform duration-200 animate-whatsapp-pulse cursor-pointer cursor-copy"
        title="WhatsApp Us"
      >
        <MessageSquare size={26} className="fill-white stroke-none transform -translate-y-0.5" />
      </a>

      {/* 2. Vertical "Book Now" floating tab on the right edge of the viewport */}
      <AnimatePresence>
        {showBookTab && (
          <motion.a
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            href="tel:+919960976955"
            className="fixed right-0 top-1/2 -translate-y-1/2 z-40 bg-brand-gold hover:bg-[#B3933C] text-white font-sans text-xs font-bold tracking-[0.2em] py-5 px-3 rounded-l-2xl shadow-2xl flex items-center gap-2 select-none hover:-translate-x-1 transition-all duration-200"
            style={{
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
              transform: 'translateY(-50%)'
            }}
          >
            <div className="flex flex-col items-center gap-1.5 transform rotate-180">
              <PhoneCall size={13} className="shrink-0 stroke-[2.5]" />
              <span className="uppercase text-nowrap pointer-events-none">BOOK DIRECT NOW</span>
            </div>
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
