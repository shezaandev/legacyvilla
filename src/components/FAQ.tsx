import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQS } from '../data';
import SectionHeader from './SectionHeader';

export default function FAQ() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleFAQ = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section 
      id="faq" 
      className="py-20 md:py-28 bg-brand-cream border-y border-brand-border/40"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <SectionHeader 
          tag="FREQUENTLY ASKED QUESTIONS"
          title="Everything You Need to Know Before You Book"
          subtitle="Get instant answers about reservation privacy, chef menus, capacities, check-in, and location guidelines."
        />

        {/* Accordions Frame */}
        <div className="mt-12 space-y-4">
          {FAQS.map((faq, idx) => {
            const isExpanded = expandedId === faq.id;
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-white rounded-2xl border border-brand-border/40 overflow-hidden shadow-[0_2px_8px_-1px_rgba(0,0,0,0.02)] hover:shadow-md transition-all duration-300"
              >
                {/* Accordion Trigger bar */}
                <button
                  onClick={() => toggleFAQ(faq.id)}
                  className="w-full text-left px-5 py-5 sm:px-6 sm:py-6 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus:bg-brand-sage/10"
                >
                  <span className="font-serif text-base sm:text-lg font-semibold text-brand-green tracking-tight leading-snug">
                    {faq.question}
                  </span>
                  
                  {/* Plus/Minus gold indicator icon */}
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-brand-sage/60 text-brand-gold flex items-center justify-center font-serif text-lg font-bold select-none">
                    {isExpanded ? '−' : '+'}
                  </div>
                </button>

                {/* Expanding Content */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                    >
                      <div className="px-5 pb-6 sm:px-6 sm:pb-7 border-t border-brand-border/20 pt-4">
                        <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed text-[15px] font-light">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
