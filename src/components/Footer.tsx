import { motion } from 'motion/react';
import { Phone, MessageSquare, MapPin, Instagram, Star } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Amenities', href: '#amenities' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Nearby Attractions', href: '#nearby' },
    { label: 'Guest Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="bg-dark-green text-brand-cream/80 pt-16 pb-8 border-t border-brand-gold/10 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Centered Brand Block */}
        <div className="text-center pb-12 border-b border-white/5 space-y-3">
          <div className="flex items-center justify-center gap-2">
            <span className="text-2xl select-none">🌱</span>
            <span className="font-serif font-bold text-2xl md:text-3xl text-white tracking-wide">
              Legacy Villa
            </span>
          </div>
          <p className="font-accent italic text-brand-gold text-sm max-w-sm mx-auto">
            "The place where you come in as a guest and leave as family."
          </p>
        </div>

        {/* 3 Columns Grid Directory */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 py-12 text-sm">
          
          {/* Column 1: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-white border-l-2 border-brand-gold pl-3">
              Quick Directory
            </h4>
            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
              {quickLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-sans text-[13px] hover:text-brand-gold transition-colors block"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Contact Info */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-white border-l-2 border-brand-gold pl-3">
              Direct Contact
            </h4>
            <div className="space-y-3">
              <a 
                href="tel:+919960976955" 
                className="flex items-center gap-2.5 hover:text-brand-gold transition-colors text-[13px]"
              >
                <Phone size={13} className="text-brand-gold fill-brand-gold stroke-none" />
                <span>+91 99609 76955</span>
              </a>
              
              <a 
                href="https://wa.me/919960976955" 
                target="_blank" 
                referrerPolicy="no-referrer"
                className="flex items-center gap-2.5 hover:text-brand-gold transition-colors text-[13px]"
              >
                <MessageSquare size={13} className="text-emerald-500 fill-emerald-500 stroke-none" />
                <span>WhatsApp chat link</span>
              </a>
              
              <div 
                className="flex items-start gap-2.5 text-[13px] text-brand-cream/60 leading-relaxed select-text"
              >
                <MapPin size={13} className="text-brand-gold shrink-0 mt-0.5" />
                <span>Bhushi Gaon, INS Shivaji Road, Lonavala, MH 410401</span>
              </div>
            </div>
          </div>

          {/* Column 3: Follow Us */}
          <div className="space-y-4">
            <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-white border-l-2 border-brand-gold pl-3">
              Follow & Review
            </h4>
            <div className="space-y-3">
              <div className="flex gap-2.5">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-center gap-2 text-xs md:text-[13px] hover:text-brand-gold transition-colors"
                >
                  <Instagram size={14} className="text-brand-gold" />
                  <span>Instagram @legacyvilla</span>
                </a>
              </div>
              <div className="flex gap-2.5 pt-1.5">
                <a
                  href="https://maps.google.com/?q=18.7328,73.4043"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-white/10 hover:text-brand-gold transition-colors px-4 py-2 rounded-lg border border-white/5"
                >
                  <Star size={12} className="text-brand-gold fill-brand-gold stroke-none" />
                  <span className="font-sans text-[11px] uppercase tracking-wider font-semibold text-white">
                    Submit Google Review
                  </span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="border-t border-white/5 pt-8 text-center text-xs text-brand-cream/50 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-sans">
            © {currentYear} Legacy Villa, Lonavala. All Rights Reserved.
          </p>
          <p className="font-sans flex items-center justify-center gap-1.5">
            <span>Designed with</span>
            <span className="text-red-500 text-sm">❤️</span>
            <span>for unforgettable stays of Sahyadri hilltop elegance</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
