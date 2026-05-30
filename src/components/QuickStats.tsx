import { motion } from 'motion/react';
import { QUICK_STATS } from '../data';

export default function QuickStats() {
  return (
    <section 
      id="quick-stats"
      className="relative bg-brand-cream border-y border-brand-border/60 py-10 md:py-12"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-6 items-center">
          {QUICK_STATS.map((stat, idx) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="relative flex flex-col items-center text-center px-4"
            >
              {/* Stat Icon */}
              <div className="text-3xl md:text-4xl mb-3">{stat.icon}</div>
              
              {/* Stat Title */}
              <h3 className="font-serif font-bold text-2xl md:text-3xl text-brand-green tracking-tight leading-none">
                {stat.title}
              </h3>
              
              {/* Stat Labels */}
              <p className="mt-1.5 font-sans font-semibold text-xs md:text-sm text-brand-charcoal uppercase tracking-wider">
                {stat.label}
              </p>
              <p className="mt-0.5 font-sans text-[11px] text-brand-muted">
                {stat.subLabel}
              </p>

              {/* Gold vertical divider on desktop, only between elements */}
              {idx < 3 && (
                <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-brand-gold/30" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
