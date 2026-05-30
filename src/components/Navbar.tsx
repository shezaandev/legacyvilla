import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Simple active link detection
      const sections = ['home', 'about', 'amenities', 'gallery', 'nearby', 'reviews', 'faq', 'contact'];
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Amenities', href: '#amenities', id: 'amenities' },
    { label: 'Gallery', href: '#gallery', id: 'gallery' },
    { label: 'Nearby', href: '#nearby', id: 'nearby' },
    { label: 'Reviews', href: '#reviews', id: 'reviews' },
    { label: 'FAQ', href: '#faq', id: 'faq' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md py-4 shadow-md border-b border-brand-border/40'
            : 'bg-white/90 backdrop-blur-sm py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2 group">
            <div className="text-brand-gold relative">
              {/* Gold luxury leaf symbol */}
              <span className="text-2xl">🌱</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-xl md:text-2xl text-brand-green tracking-wide leading-none">
                Legacy Villa
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-brand-gold font-bold">
                Lonavala
              </span>
            </div>
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-sans text-sm font-medium tracking-wide transition-all duration-200 relative py-1 hover:text-brand-gold ${
                  activeSection === link.id ? 'text-brand-gold font-semibold' : 'text-brand-charcoal'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <motion.div
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-gold"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden sm:flex items-center">
            <a
              href="tel:+919960976955"
              className="flex items-center gap-2 bg-brand-gold hover:bg-[#B3933C] text-white font-sans text-sm font-semibold tracking-wider px-6 py-2.5 rounded-full shadow-sm hover:shadow-md hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              <Phone size={14} className="stroke-[3]" />
              <span>BOOK NOW</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-brand-green hover:text-brand-gold p-2 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 w-full bg-white z-40 border-b border-brand-border shadow-xl lg:hidden max-h-[calc(100vh-70px)] overflow-y-auto"
          >
            <div className="px-4 py-6 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-3 px-4 rounded-lg font-sans text-base font-medium tracking-wide transition-colors ${
                    activeSection === link.id
                      ? 'bg-brand-sage text-brand-gold font-semibold border-l-4 border-brand-gold'
                      : 'text-brand-charcoal hover:bg-brand-cream/50 hover:text-brand-gold'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-4 border-t border-brand-border/60">
                <a
                  href="tel:+919960976955"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full flex items-center justify-center gap-2 bg-brand-gold hover:bg-[#B3933C] text-white font-sans font-bold py-3.5 rounded-full transition-colors"
                >
                  <Phone size={16} className="stroke-[3]" />
                  <span>CALL TO BOOK: +91 99609 76955</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
