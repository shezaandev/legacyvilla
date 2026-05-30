import { motion } from 'motion/react';
import { Phone, MessageSquare, MapPin, Instagram, Clock, Mail } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function Contact() {
  return (
    <section 
      id="contact" 
      className="py-20 md:py-28 bg-brand-green text-white relative overflow-hidden"
    >
      {/* Decorative luxury backgrounds */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-brand-gold/5 rounded-full blur-3xl transform -translate-x-12 -translate-y-12" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-black/20 rounded-full blur-2xl transform translate-x-12 translate-y-12" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <SectionHeader 
          tag="GET IN TOUCH"
          title="We'd Love to Host You"
          subtitle="Ready to book or have questions? Get instant answers directly from our villa management team."
          dark={true}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-stretch">
          
          {/* Left Column: Contact info & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 flex flex-col justify-between space-y-8"
          >
            <div className="space-y-6">
              <h3 className="font-serif text-2xl md:text-3xl font-semibold text-white tracking-tight border-b border-white/10 pb-4">
                Reach Out Directly
              </h3>
              
              {/* Detailed Rows */}
              <div className="space-y-4">
                
                {/* Phone row */}
                <a 
                  href="tel:+919960976955"
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                >
                  <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                    <Phone size={18} className="fill-white stroke-none" />
                  </div>
                  <div>
                    <span className="font-sans text-xs text-white/50 block font-bold uppercase tracking-wider">
                      Phone Call
                    </span>
                    <span className="font-sans font-bold text-base tracking-wide mt-0.5 block hover:text-brand-gold transition-colors">
                      +91 99609 76955
                    </span>
                  </div>
                </a>

                {/* WhatsApp row */}
                <a 
                  href="https://wa.me/919960976955"
                  target="_blank"
                  referrerPolicy="no-referrer"
                  className="flex items-start gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5"
                >
                  <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center flex-shrink-0 text-white shadow-sm">
                    <MessageSquare size={18} className="fill-white stroke-none" />
                  </div>
                  <div>
                    <span className="font-sans text-xs text-white/50 block font-bold uppercase tracking-wider">
                      WhatsApp Messaging
                    </span>
                    <span className="font-sans font-bold text-base tracking-wide mt-0.5 block hover:text-emerald-400 transition-colors">
                      +91 99609 76955
                    </span>
                  </div>
                </a>

                {/* Address row */}
                <div className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 select-text">
                  <div className="w-10 h-10 rounded-full bg-brand-gold flex items-center justify-center flex-shrink-0 text-white">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <span className="font-sans text-xs text-white/50 block font-bold uppercase tracking-wider">
                      Villa Address
                    </span>
                    <span className="font-sans text-sm md:text-base leading-relaxed mt-1 block font-light">
                      Legacy Villa, INS Shivaji Road, Bhushi Gaon, Khondagewadi, Lonavala, Maharashtra 410401
                    </span>
                  </div>
                </div>

                {/* Checklist timelines */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <Clock size={16} className="text-brand-gold shrink-0" />
                    <div>
                      <span className="font-sans text-[10px] text-white/50 uppercase block font-bold">Check-In</span>
                      <span className="font-sans text-xs font-bold">12:00 PM</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                    <Clock size={16} className="text-brand-gold shrink-0" />
                    <div>
                      <span className="font-sans text-[10px] text-white/50 uppercase block font-bold">Check-Out</span>
                      <span className="font-sans text-xs font-bold">11:00 AM</span>
                    </div>
                  </div>
                </div>

                {/* Instagram handle row */}
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-white/5 border border-white/5">
                  <Instagram size={16} className="text-brand-gold shrink-0" />
                  <div>
                    <span className="font-sans text-[10px] text-white/50 uppercase block font-bold">Instagram</span>
                    <a href="https://instagram.com" target="_blank" referrerPolicy="no-referrer" className="font-sans text-xs font-bold hover:text-brand-gold transition-colors">@legacyvilla</a>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Action Dialing CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="tel:+919960976955"
                className="flex-1 flex items-center justify-center gap-2 bg-brand-gold hover:bg-[#B3933C] text-white font-sans text-sm font-bold tracking-wider py-4 rounded-full transition-transform hover:scale-[1.03] active:scale-95 shadow-md uppercase"
              >
                <Phone size={14} className="fill-white stroke-none" />
                <span>Call Now: 9960976955</span>
              </a>

              <a
                href="https://wa.me/919960976955"
                target="_blank"
                referrerPolicy="no-referrer"
                className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-sm font-bold tracking-wider py-4 rounded-full transition-transform hover:scale-[1.03] active:scale-95 shadow-md uppercase"
              >
                <MessageSquare size={14} className="fill-white stroke-none" />
                <span>WhatsApp Now</span>
              </a>
            </div>

          </motion.div>

          {/* Right Column: Google Maps centered embed, rounded corners, 400px height */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="w-full h-[400px] md:h-full min-h-[400px] rounded-2xl overflow-hidden shadow-2xl relative border-4 border-white/5 group">
              <iframe
                title="Legacy Villa Lonavala Destination Location Map"
                src="https://maps.google.com/maps?q=18.7328,73.4043&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className="w-full h-full border-0 absolute inset-0"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              {/* Luxury gold top accent glow */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent" />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
