import { motion } from 'motion/react';
import { MapPin, Navigation } from 'lucide-react';
import { ATTRACTIONS } from '../data';
import SectionHeader from './SectionHeader';

export default function Nearby() {
  return (
    <section id="nearby" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader 
          tag="EXPLORE LONAVALA"
          title="Legacy Villa is Your Gateway to the Best of Lonavala"
          subtitle="Step outside and discover the magic of the Sahyadri hills — all within minutes of your stay."
        />

        {/* Attractions Grid / Row */}
        {/* On mobile, it scrolls horizontally; on desktop, it displays as a 3-column grid */}
        <div className="mt-12 flex sm:grid sm:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto pb-6 sm:pb-0 scrollbar-none snap-x snap-mandatory">
          {ATTRACTIONS.map((att, idx) => (
            <motion.div
              key={att.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md border border-brand-border/30 group transition-all duration-300 min-w-[280px] sm:min-w-0 snap-center flex-shrink-0 flex flex-col"
            >
              {/* Photo Area with zoom */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={att.image}
                  alt={att.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center transition-transform duration-[4s] group-hover:scale-105"
                />
                
                {/* Distance Badge top-left */}
                <div className="absolute top-4 left-4 bg-brand-green/90 backdrop-blur-md text-white text-[11px] font-bold tracking-wider px-3 py-1.5 rounded-full flex items-center gap-1">
                  <Navigation size={10} className="fill-white stroke-none" />
                  <span>{att.distance} · {att.driveTime}</span>
                </div>
              </div>

              {/* Text Card details */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="font-serif font-bold text-lg text-brand-green group-hover:text-brand-gold transition-colors duration-200">
                    {att.name}
                  </h4>
                  <p className="font-sans text-brand-muted text-xs md:text-sm mt-2 leading-relaxed">
                    {att.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-brand-border/40 flex items-center gap-1.5 text-brand-gold font-sans font-semibold text-xs uppercase tracking-wider">
                  <MapPin size={12} />
                  <span>View Details</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Small Google map location embed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-16 rounded-2xl overflow-hidden border border-brand-border/60 shadow-inner group"
        >
          {/* Section banner */}
          <div className="bg-brand-cream/80 px-6 py-4 border-b border-brand-border/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left select-none">
            <div className="flex items-center gap-2">
              <span className="text-xl">📍</span>
              <div>
                <h4 className="font-sans font-bold text-sm text-brand-green">Our Scenic Location Pin</h4>
                <p className="font-sans text-[11px] text-brand-muted">Bhushi Gaon, INS Shivaji Road, Lonavala</p>
              </div>
            </div>
            <a 
              href="https://maps.google.com/?q=18.7328,73.4043" 
              target="_blank" 
              referrerPolicy="no-referrer"
              className="text-[11px] font-bold tracking-widest bg-brand-green hover:bg-brand-charcoal text-white uppercase px-4 py-2 rounded-full cursor-pointer transition-all duration-200"
            >
              Open in Google Maps
            </a>
          </div>

          {/* Map details iframe */}
          <iframe
            title="Legacy Villa location Pin Map"
            src="https://maps.google.com/maps?q=18.7328,73.4043&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="w-full h-80 border-0"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer"
          />
        </motion.div>

      </div>
    </section>
  );
}
