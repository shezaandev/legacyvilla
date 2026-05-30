import { motion } from 'motion/react';
import { Phone, MessageSquare, ShieldCheck, CheckCircle, HelpCircle } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function BookingInfo() {
  const stayDetails = [
    { label: '🏠 Property Type', val: 'Entire Villa (Exclusive Booking Only)' },
    { label: '🛏️ Bedrooms', val: '7 AC Bedrooms with Ensuite Baths & TVs' },
    { label: '👥 Ideal For', val: 'Families, Groups, Corporates & Celebrations' },
    { label: '📅 Check-in Time', val: '12:00 PM (Early check-in on request)' },
    { label: '📅 Check-out Time', val: '11:00 AM (Late checkout negotiable)' },
    { label: '💰 Starting Price', val: '₹22,000 / night onwards (taxes included)' },
    { label: '🐾 Pets Policy', val: 'Not allowed (due to allergy controls)' },
    { label: '🚬 Smoking Policy', val: 'Permitted in designated outside areas only' }
  ];

  return (
    <section 
      id="booking-info" 
      className="py-20 md:py-28 bg-brand-cream border-y border-brand-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <SectionHeader 
          tag="STAY DETAILS"
          title="Plan Your Perfect Getaway"
          subtitle="Explore our simple booking guidelines, straightforward pricing, and transparent policies."
        />

        {/* 2-Column Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-12 items-stretch">
          
          {/* Left Side: Info Card (white background with shadow) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white rounded-2xl p-6 md:p-8 shadow-md border border-brand-border/40 flex flex-col justify-between"
          >
            <div>
              <h3 className="font-serif text-2xl font-semibold text-brand-green mb-6 border-b border-brand-border/40 pb-4">
                Booking Details & Guidelines
              </h3>
              
              <div className="divide-y divide-brand-border/30">
                {stayDetails.map((detail, idx) => (
                  <div key={idx} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="font-sans font-semibold text-sm text-brand-charcoal">
                      {detail.label}
                    </span>
                    <span className="font-sans text-sm text-brand-muted text-left sm:text-right">
                      {detail.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 bg-brand-sage/40 rounded-xl border border-brand-border/30 flex items-start gap-3">
              <ShieldCheck className="text-[#1A3D2B] mt-0.5 flex-shrink-0" size={18} />
              <p className="font-sans text-xs text-brand-muted leading-relaxed">
                By booking directly through phone or WhatsApp, you bypass excessive OTA commission fees, ensuring the absolute best guaranteed pricing for Lonavala private villas.
              </p>
            </div>
          </motion.div>

          {/* Right Side: Booking CTA Card (Deep Forest Green, white text) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-brand-green text-white rounded-2xl p-8 shadow-xl flex flex-col justify-between relative overflow-hidden ring-4 ring-brand-gold/10"
          >
            {/* Background design elements */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-brand-gold/10 rounded-full blur-2xl transform translate-x-10 -translate-y-10" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-emerald-800/20 rounded-full blur-xl transform -translate-x-5 translate-y-5" />

            <div className="relative z-10 space-y-6">
              <span className="text-xs font-bold tracking-widest text-brand-gold uppercase block">
                DIRECT RESERVATIONS
              </span>
              <h3 className="font-serif text-3xl md:text-4xl font-semibold text-white tracking-tight leading-tight">
                Ready to Book Your Escape?
              </h3>
              <p className="font-sans text-brand-cream/85 text-sm sm:text-base leading-relaxed font-light">
                For live availability status, personalized gourmet catering rates, and exclusive large group deals — reach out to our team directly. We respond within minutes.
              </p>
            </div>

            {/* Calling Buttons */}
            <div className="relative z-10 space-y-4 my-8">
              <a
                href="tel:+919960976955"
                className="w-full flex items-center justify-center gap-3 bg-brand-gold hover:bg-[#B3933C] text-white font-sans font-bold py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-95"
              >
                <Phone size={18} className="fill-white stroke-none" />
                <span>📞 Call Now: 9960976955</span>
              </a>

              <a
                href="https://wa.me/9199650976955"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full flex items-center justify-center gap-3 bg-white hover:bg-white/95 text-brand-green font-sans font-bold py-4 rounded-full shadow-lg transition-all duration-300 transform hover:scale-[1.02] active:scale-95 border border-brand-border"
              >
                <MessageSquare size={18} className="text-emerald-600 fill-emerald-600 stroke-none" />
                <span>💬 WhatsApp Availability</span>
              </a>
            </div>

            {/* Policy badges */}
            <div className="relative z-10 space-y-3.5 border-t border-white/10 pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-brand-gold" />
                <span className="font-sans text-xs text-brand-cream font-medium">Free cancellation up to 30 days</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-brand-gold" />
                <span className="font-sans text-xs text-brand-cream font-medium">Instant Booking Confirmation</span>
              </div>
              <div className="flex items-center gap-3">
                <CheckCircle size={16} className="text-brand-gold" />
                <span className="font-sans text-xs text-brand-cream font-medium">100% Direct Rates (No Commission)</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
