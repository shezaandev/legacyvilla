import { motion } from 'motion/react';
import { AMENITIES } from '../data';
import SectionHeader from './SectionHeader';

export default function Amenities() {
  const bottomPrivileges = [
    'Welcome Drinks',
    'Breakfast in Room',
    'Early Check-in on Request',
    'Late Checkout Negotiable'
  ];

  return (
    <section 
      id="amenities" 
      className="py-20 md:py-28 bg-brand-sage relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with tag & title */}
        <SectionHeader 
          tag="WHAT'S INCLUDED"
          title="Everything You Need. Nothing You Don't."
          subtitle="Designed to provide extreme comfort, absolute privacy, and impeccable hospitality."
        />

        {/* 14 Amenities Grid (responsive layout) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mt-12">
          {AMENITIES.map((amenity, idx) => (
            <motion.div
              key={amenity.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.04 }}
              className="bg-white rounded-2xl p-6 shadow-[0_4px_15px_-3px_rgba(0,0,0,0.03),0_4px_6px_-2px_rgba(0,0,0,0.02)] hover:shadow-lg hover:scale-[1.015] transition-all duration-300 border border-brand-border/30 flex gap-4"
            >
              {/* Icon Container */}
              <div className="flex-shrink-0 text-3xl select-none">{amenity.icon}</div>
              
              {/* Text Context */}
              <div className="space-y-1">
                <h4 className="font-sans font-bold text-base text-brand-green tracking-wide">
                  {amenity.title}
                </h4>
                <p className="font-sans text-brand-muted text-sm leading-relaxed">
                  {amenity.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Privilege Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 bg-brand-gold rounded-2xl p-6 md:p-8 shadow-md text-white text-center flex flex-col md:flex-row items-center justify-around gap-6"
        >
          {bottomPrivileges.map((p, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="text-white/80 font-serif text-lg">✦</span>
              <span className="font-sans text-sm md:text-base font-semibold tracking-wider uppercase">
                {p}
              </span>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
