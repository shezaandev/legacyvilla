import { motion } from 'motion/react';
import { Phone, MessageSquare, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-brand-charcoal"
    >
      {/* Cinematic background image with light parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] scale-105"
        style={{
          backgroundImage: `url('/images/hero-bg.jpg')`
        }}
      />

      {/* Luxury overlay dark gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-green/90 via-black/40 to-black/30" />

      {/* Hero Core Content Container */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 flex flex-col items-center">
        
        {/* Soft Badge Pill */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-medium tracking-wider mb-6"
        >
          <span>⭐ 4.3 / 5</span>
          <span className="w-1 h-1 rounded-full bg-white/40"></span>
          <span>400+ Happy Guests</span>
          <span className="w-1 h-1 rounded-full bg-white/40"></span>
          <span>Lonavala's Top Villa</span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight leading-none mb-4"
        >
          Your Private Hilltop Escape in Lonavala
        </motion.h1>

        {/* Subheadline specs list */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-brand-cream text-base sm:text-lg md:text-xl font-light tracking-wide max-w-2xl mb-5"
        >
          7 BHK Entire Villa · Private Pool · Lake Views · In-House Dining
        </motion.p>

        {/* Brand Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="font-accent italic text-brand-gold text-[17px] sm:text-[19px] md:text-[22px] font-normal leading-relaxed mb-10 max-w-xl text-shadow-sm"
        >
          "The place where you come in as a guest and leave as family."
        </motion.p>

        {/* Two CTAs Side-by-Side */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <a
            href="tel:+919960976955"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-brand-gold hover:bg-[#B3933C] text-white font-sans text-sm sm:text-base font-bold tracking-wider px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-[1.03] active:scale-95"
          >
            <Phone size={16} className="fill-white stroke-none" />
            <span>Call to Book — 9960976955</span>
          </a>

          <a
            href="https://wa.me/919960976955"
            target="_blank"
            referrerPolicy="no-referrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-sm sm:text-base font-bold tracking-wider px-8 py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-[1.03] active:scale-95"
          >
            <MessageSquare size={16} className="fill-white stroke-emerald-600" />
            <span>WhatsApp Us</span>
          </a>
        </motion.div>
      </div>

      {/* Down-arrow Animation */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[10px] tracking-[0.25em] text-white/50 uppercase mb-1 font-bold">Discover</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <a href="#about" className="text-brand-gold hover:text-white transition-colors duration-200">
            <ChevronDown size={28} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
