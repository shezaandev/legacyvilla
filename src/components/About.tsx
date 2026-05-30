import { motion } from 'motion/react';

export default function About() {
  const highlights = [
    'Entire Villa — Not Shared With Strangers',
    'Ranked Among Top 3 Villas in Lonavala',
    'Caretaker On-Call 24/7'
  ];

  const collageImages = [
    {
      url: '/images/bedroom-suite.jpg',
      alt: 'Luxury Suite Bedroom'
    },
    {
      url: '/images/pool-lounge.jpg',
      alt: 'Private Pool Lounge'
    },
    {
      url: '/images/valley-view-terrace.jpg',
      alt: 'Valley View Terrace'
    },
    {
      url: '/images/living-lounge.jpg',
      alt: 'Indoor Common Area Lounge'
    }
  ];

  return (
    <section id="about" className="py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left: Content Text block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="space-y-2">
              <span className="text-xs font-bold tracking-[0.2em] text-brand-gold uppercase block">
                ABOUT LEGACY VILLA
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-brand-green leading-tight">
                More Than a Villa.<br />A Home Away From Home.
              </h2>
            </div>

            <p className="font-sans text-brand-charcoal text-base sm:text-lg leading-relaxed font-light">
              Legacy Villa is Lonavala's most beloved private retreat — a spacious 7-bedroom haven nestled on 
              <strong> INS Shivaji Road, Bhushi Gaon</strong>, just 1.7 km from the iconic Bhushi Dam. Surrounded by the lush 
              Sahyadri hills with stunning views of Lonavala Lake, Legacy Villa offers the perfect blend of natural beauty, 
              supreme comfort, and heartfelt hospitality.
            </p>

            <p className="font-sans text-brand-muted text-sm sm:text-base leading-relaxed">
              Book the entire villa exclusively for your group — whether it's a family holiday, a birthday celebration, an 
              anniversary getaway, or a corporate offsite. With a private swimming pool, in-house chef, daily housekeeping, 
              and a caretaker available around the clock, every detail of your stay is professionally taken care of.
            </p>

            {/* Check Highlight Badges */}
            <div className="pt-4 space-y-3.5">
              {highlights.map((highlight, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-5 h-5 rounded-full bg-brand-sage text-emerald-800 text-xs font-bold">
                    ✓
                  </div>
                  <span className="font-sans text-sm md:text-base font-semibold text-brand-green tracking-wide">
                    {highlight}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right: Stacked Collage Grid of Villa Photos */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-6"
          >
            <div className="grid grid-cols-2 gap-4">
              {collageImages.map((img, idx) => (
                <div
                  key={idx}
                  className={`relative overflow-hidden rounded-2xl shadow-md group ${
                    idx === 1 ? 'translate-y-6' : idx === 2 ? '-translate-y-6' : ''
                  }`}
                >
                  <img
                    src={img.url}
                    alt={img.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-44 sm:h-56 object-cover object-center transition-transform duration-[4s] group-hover:scale-105"
                  />
                  {/* Subtle dark mask on hover with title */}
                  <div className="absolute inset-0 bg-brand-green/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
