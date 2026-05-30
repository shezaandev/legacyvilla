/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import QuickStats from './components/QuickStats';
import About from './components/About';
import Amenities from './components/Amenities';
import Gallery from './components/Gallery';
import BookingInfo from './components/BookingInfo';
import Reviews from './components/Reviews';
import Nearby from './components/Nearby';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingElements from './components/FloatingElements';

export default function App() {
  return (
    <div className="relative font-sans text-brand-charcoal bg-white select-none selection:bg-brand-gold/25">
      {/* 1. Header Navigation Bar (Sticky) */}
      <Navbar />

      {/* 2. Hero viewport area */}
      <Hero />

      {/* 3. Quick Stats Ribbon */}
      <QuickStats />

      {/* 4. Luxury narrative story content */}
      <About />

      {/* 5. 14 standard amenities with gold highlight ribbon */}
      <Amenities />

      {/* 6. Filterable image masonry block & lightbox */}
      <Gallery />

      {/* 7. Double grid transparent conditions table and Booking card */}
      <BookingInfo />

      {/* 8. Star verified guests review carousel */}
      <Reviews />

      {/* 9. Local Sahyadri scenic attractions & custom maps coordinates pin */}
      <Nearby />

      {/* 10. 10 luxury accordion frequently asked lists */}
      <FAQ />

      {/* 11. Dark high-contrast Contact address block & maps layout */}
      <Contact />

      {/* 12. Corporate site map footer menu */}
      <Footer />

      {/* 13. High conversation Floating CTA widgets */}
      <FloatingElements />
    </div>
  );
}

