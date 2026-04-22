import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Instagram, Wine, Music, Utensils, Moon, CheckCircle2, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-panel py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <a href="#" className="flex items-center">
          <img src="/nayslogo.png" alt="Nays TreEat Logo" className="h-16 md:h-24 w-auto brightness-0 invert" style={{ filter: 'brightness(0) invert(1)' }} />
        </a>
        <div className="hidden md:flex items-center space-x-8 text-sm uppercase tracking-widest">
          <a href="#about" className="hover:text-amber-500 transition-colors">About</a>
          <a href="#experience" className="hover:text-amber-500 transition-colors">Experience</a>
          <a href="#menu" className="hover:text-amber-500 transition-colors">Menu</a>
          <a href="#gallery" className="hover:text-amber-500 transition-colors">Gallery</a>
          <a href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat." target="_blank" rel="noopener noreferrer" className="px-6 py-2 rounded-full border border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-charcoal-900 transition-all btn-glow">Book Now</a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full left-0 w-full glass-panel flex flex-col items-center py-8 space-y-6 md:hidden"
        >
          <a href="#about" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500 transition-colors">About</a>
          <a href="#experience" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500 transition-colors">Experience</a>
          <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500 transition-colors">Menu</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-amber-500 transition-colors">Gallery</a>
          <a href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat." target="_blank" rel="noopener noreferrer" onClick={() => setMobileMenuOpen(false)} className="px-6 py-2 rounded-full bg-amber-500 text-charcoal-900 font-medium text-center">Book Now</a>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const images = ["/dronetop.jpg", "/hero.jpg", "/hero2.jpg", "/hero3.jpg", "/hero4.jpg"];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentIndex}
            src={images[currentIndex]}
            alt="Nays TreEat Ambiance"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
            className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-900/70 via-charcoal-900/40 to-transparent z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-charcoal-900/10 to-charcoal-900/40 z-10"></div>
      </div>

      <div className="relative z-20 px-6 md:px-16 lg:px-24 max-w-7xl mx-auto w-full mt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "80px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-1 bg-amber-500 mb-8"
          ></motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            className="font-serif text-3xl md:text-5xl lg:text-7xl font-medium text-white mb-6 leading-none"
          >
            An <span className="italic text-amber-500 font-light text-glow">Elevated</span> <br />
            Dining Experience <br />
            <span className="text-2xl md:text-4xl text-amber-500/90 font-light italic">In Goa.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="text-base md:text-lg text-gray-300 font-light mb-10 tracking-wide max-w-xl border-l-2 border-white/10 pl-6"
          >
            Where nature meets indulgence. At Nay’s TreEAT, every dish is crafted to delight the senses—blending global flavours with soulful hospitality in a serene Goan setting.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
            className="flex flex-wrap gap-6 items-center"
          >
            <a href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat." target="_blank" rel="noopener noreferrer" className="inline-block px-8 py-4 rounded-full bg-amber-500 text-charcoal-900 font-medium text-base hover:bg-amber-400 transition-all btn-glow shadow-[0_0_30px_rgba(212,175,55,0.3)]">
              Reserve Your Table
            </a>
            <a href="#menu" className="inline-block px-8 py-4 rounded-full border border-white/20 text-white font-medium text-base hover:border-amber-500 hover:text-amber-500 transition-all">
              Explore Menu
            </a>
          </motion.div>
        </div>
      </div>

    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 relative bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-deepgreen-800 rounded-[2rem] transform rotate-3 opacity-50"></div>
            <img
              src="/table.jpg"
              alt="Nays TreEat Interior"
              className="relative z-10 rounded-[2rem] w-full h-[600px] object-cover shadow-2xl"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-3xl z-20"
            >
              <p className="font-serif text-3xl text-amber-500 italic">Est. 2010</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="font-serif text-5xl md:text-6xl mb-8 leading-tight">An <span className="text-amber-500 italic">Elevated</span> Dining Experience in Goa.</h2>
            <p className="text-gray-400 text-lg leading-relaxed mb-8 font-light">
              Nestled in Goa, Nay’s TreEAT is more than a restaurant—it’s an experience of flavour, warmth, and refined dining.
              Blending authentic Goan roots with continental finesse, every dish is thoughtfully curated.
              A tranquil space where every visit feels truly special.      </p>
            <p className="text-gray-400 text-lg leading-relaxed mb-10 font-light">
              A heartfelt venture by the Dias family, Nay’s TreEAT is rooted in passion and a deep love for food. At its core are handcrafted spice blends by a Goan mother with 45+ years in the medical field, adding care and authenticity to every dish. Led by Naham Rhinaydd Dias, with 11+ years of international hospitality experience, and supported by Mabyn Dias in shaping the brand, the space beautifully blends authentic Goan flavours with refined continental dining.              Blending authentic Goan flavours with continental influences, Nay’s TreEAT is where tradition meets refined dining.            </p>
            <a href="#menu" className="inline-flex items-center space-x-2 text-amber-500 font-medium hover:text-amber-400 transition-colors group">
              <span>Discover Our Menu</span>
              <motion.span
                className="inline-block"
                whileHover={{ x: 5 }}
              >→</motion.span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Experience = () => {
  const experiences = [
    { icon: <Wine className="w-8 h-8 text-amber-500" />, title: "Crafted Cocktails", desc: "Signature mixes designed to elevate your night.", img: "/drinks (1).jpg" },
    { icon: <Music className="w-8 h-8 text-amber-500" />, title: "Live Vibes", desc: "Curated beats and live performances.", img: "/bar.jpg" },
    { icon: <Utensils className="w-8 h-8 text-amber-500" />, title: "Premium Dining", desc: "Culinary masterpieces for the refined palate.", img: "/food (12).jpg" },
    { icon: <Moon className="w-8 h-8 text-amber-500" />, title: "Night Ambience", desc: "Cinematic lighting and moody aesthetics.", img: "/drone.jpg" }
  ];

  return (
    <section id="experience" className="py-24 relative bg-deepgreen-900 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-20 pt-12">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl mb-4"
          >
            The <span className="text-amber-500 italic">Signature</span> Experience
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="glass-panel overflow-hidden rounded-[2rem] hover:-translate-y-2 transition-transform duration-300 group cursor-default"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={exp.img} 
                  alt={exp.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute inset-0 bg-charcoal-900/40 group-hover:bg-charcoal-900/20 transition-colors duration-500"></div>
                <div className="absolute top-4 right-4 p-3 rounded-full bg-charcoal-900/60 backdrop-blur-md border border-white/10 group-hover:bg-amber-500 group-hover:text-charcoal-900 transition-all duration-300">
                  {exp.icon}
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-serif text-2xl mb-3">{exp.title}</h3>
                <p className="text-gray-400 font-light text-sm leading-relaxed">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const MenuPreview = () => {
  const categories = [
    { name: "Drinks", img: "/drinks (10).jpg" },
    { name: "Starters", img: "/food (7).jpg" },
    { name: "Main Course", img: "/food (8).jpg" }
  ];

  return (
    <section id="menu" className="py-24 bg-charcoal-900 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl md:text-5xl mb-4">A Taste of <span className="text-amber-500 italic">Excellence</span></h2>
            <p className="text-gray-400 font-light max-w-md">Explore a glimpse of our carefully curated offerings.</p>
          </motion.div>
          <motion.a
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#"
            className="mt-6 md:mt-0 px-6 py-3 rounded-full border border-gray-600 text-gray-300 hover:border-amber-500 hover:text-amber-500 transition-colors"
          >
            View Full Menu
          </motion.a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {categories.map((cat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="relative h-[400px] rounded-[2rem] overflow-hidden group cursor-pointer"
            >
              <img src={cat.img} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/20 to-transparent"></div>
              <div className="absolute bottom-8 left-8">
                <h3 className="font-serif text-3xl text-white">{cat.name}</h3>
                <div className="w-0 h-0.5 bg-amber-500 mt-2 transition-all duration-300 group-hover:w-full"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const images = [
    "/bar.jpg",
    "/drinks (1).jpg",
    "/drinks (6).jpg",
    "/food (1).jpg",
    "/food (7).jpg",
    "/food (12).jpg",
    "/drone.jpg",
    "/dronetop.jpg",
    "/drinks (10).jpg",
    "/food (10).jpg",
    "/signboard.jpg",
    "/drinks (7).jpg",
    "/drinks (8).jpg",
    "/drinks (9).jpg",
    "/food (8).jpg",
    "/food (11).jpg",
    "/food (9).jpg"
  ];

  return (
    <section id="gallery" className="py-24 bg-charcoal-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-4xl md:text-5xl mb-16 text-center"
        >
          The <span className="text-amber-500 italic">Vibe</span>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`relative overflow-hidden rounded-[1.5rem] group ${idx % 7 === 0 ? 'md:col-span-2 md:row-span-2 h-[300px] md:h-[600px]' : 'h-[150px] md:h-[288px]'}`}
            >
              <img src={img} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-charcoal-900/40 group-hover:bg-transparent transition-colors duration-500"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const testimonials = [
    { name: "Sarah J.", text: "The cocktails are unlike anything else in Goa. A truly refined experience.", rating: 5 },
    { name: "Michael R.", text: "Stunning interior and even better food. The atmosphere is cinematic.", rating: 5 },
    { name: "Elena P.", text: "Perfect balance of Goan soul and continental finesse. Will be back!", rating: 5 }
  ];

  return (
    <section className="py-24 bg-charcoal-800 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <h2 className="font-serif text-4xl md:text-5xl mb-16 text-center text-white">Guest <span className="text-amber-500 italic">Voices</span></h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-8 rounded-[2rem] border border-white/5"
            >
              <div className="flex mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <CheckCircle2 key={i} className="w-4 h-4 text-amber-500 mr-1" />
                ))}
              </div>
              <p className="text-gray-300 font-light italic mb-6">"{t.text}"</p>
              <p className="font-serif text-xl text-amber-500">— {t.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const points = [
    "Premium Ambience",
    "Unique Taste",
    "Perfect Hangout Spot",
    "Great Music & Vibes"
  ];

  return (
    <section className="py-24 bg-charcoal-900">
      <div className="max-w-4xl mx-auto px-6 md:px-12 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-3xl md:text-4xl mb-12"
        >
          Why <span className="text-amber-500 italic">Nays TreEat?</span>
        </motion.h2>

        <div className="flex flex-wrap justify-center gap-6 md:gap-12">
          {points.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex items-center space-x-3 bg-charcoal-800 px-6 py-3 rounded-full border border-white/5"
            >
              <CheckCircle2 className="w-5 h-5 text-amber-500" />
              <span className="font-light text-gray-300">{point}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Reservation = () => {
  return (
    <section id="reserve" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-deepgreen-900 via-charcoal-900 to-charcoal-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(212,175,55,0.1)_0%,transparent_50%)]"></div>

      <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-12 md:p-16 rounded-[3rem]"
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-6 text-glow">Reserve Your <span className="italic text-amber-500">Night</span></h2>
          <p className="text-gray-400 font-light text-lg mb-10">Secure your table for an unforgettable evening of premium dining and vibrant nightlife.</p>

          <motion.a
            href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block px-10 py-5 rounded-full bg-amber-500 text-charcoal-900 font-medium text-xl shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:bg-amber-400 transition-colors"
          >
            Book Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

const ReservePopup = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show after 20s initially
    const initialTimer = setTimeout(() => {
      setIsVisible(true);
    }, 20000);

    // Then every 20s interval
    const intervalTimer = setInterval(() => {
      setIsVisible(true);
    }, 20000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-charcoal-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass-panel p-10 rounded-[3rem] max-w-md w-full text-center relative"
      >
        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-6 right-6 text-gray-400 hover:text-white transition-colors z-10 bg-charcoal-900/50 rounded-full p-1"
        >
          <X className="w-6 h-6" />
        </button>
        <div className="mb-6 overflow-hidden rounded-2xl">
          <img src="/food (8).jpg" alt="Exquisite Dining" className="w-full h-48 object-cover hover:scale-110 transition-transform duration-700" />
        </div>
        <h3 className="font-serif text-3xl mb-4 text-glow">Ready to <span className="italic text-amber-500">Savor</span>?</h3>
        <p className="text-gray-400 mb-8 font-light">Join us for an unforgettable evening. Secure your table now via WhatsApp!</p>
        <a
          href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat."
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setIsVisible(false)}
          className="inline-block w-full py-4 rounded-full bg-amber-500 text-charcoal-900 font-medium text-lg hover:bg-amber-400 transition-all btn-glow shadow-[0_0_30px_rgba(212,175,55,0.3)]"
        >
          Book via WhatsApp
        </a>
      </motion.div>
    </div>
  );
};

const FloatingWhatsApp = () => {
  return (
    <a
      href="https://wa.me/919511621370?text=Hi!%20I%20would%20like%20to%20make%20a%20reservation%20at%20Nay's%20TreEat."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-[90] w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center text-white shadow-2xl hover:scale-110 transition-transform duration-300 group"
      title="Chat with us on WhatsApp"
    >
      <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-4.821 4.754a8.124 8.124 0 01-3.858-.969l-.274-.163-2.864.751.766-2.795-.183-.29a8.114 8.114 0 01-1.248-4.386c0-4.485 3.65-8.134 8.137-8.134 4.485 0 8.134 3.649 8.134 8.134 0 4.486-3.65 8.136-8.134 8.136m0-16.29C7.39 2.846 3.268 6.97 3.268 12.013c0 1.612.42 3.19 1.218 4.58L2.5 22l5.523-1.45a9.145 9.145 0 004.49 1.173c5.044 0 9.167-4.124 9.167-9.166 0-5.043-4.123-9.167-9.167-9.167z" />
      </svg>
    </a>
  );
};

const MapSection = () => {
  return (
    <section id="map" className="py-24 bg-charcoal-900 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl md:text-5xl mb-4"
          >
            Find <span className="text-amber-500 italic">Us</span>
          </motion.h2>
          <p className="text-gray-400 font-light">Visit us at our Porvorim location.</p>
        </div>

        <div className="rounded-[3rem] overflow-hidden h-[500px] shadow-2xl relative group border border-white/10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3478.5147778885407!2d73.8247437!3d15.5443504!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bbfc1529b9ff8ab%3A0xa174aef39a1400d3!2sNay&#39;s%20TreEat!5e1!3m2!1sen!2sin!4v1774247594961!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: 'grayscale(0.3) contrast(1.1) brightness(0.9)' }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Nay's TreEat Location"
          ></iframe>
          <div className="absolute inset-0 pointer-events-none rounded-[3rem] shadow-[inset_0_0_100px_rgba(0,0,0,0.5)]"></div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-charcoal-900 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <img src="/nayslogo.png" alt="Nays TreEat Logo" className="h-16 w-auto mb-6 brightness-0 invert" style={{ filter: 'brightness(0) invert(1)' }} />
            <p className="text-gray-500 font-light max-w-xs">A premium resto-bar experience in Goa. Sip, savor, and stay.</p>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Contact</h4>
            <ul className="space-y-4 text-gray-400 font-light">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>H.NO.887/23, behind Holy Family High School,<br />Kamat Nagar, Sabnis Valley, Porvorim,<br />Aradi Socorro, Goa 403501</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <span>+91 95116 21370</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-xl mb-6">Connect</h4>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/naysTreEatgoa/" className="w-10 h-10 rounded-full bg-charcoal-800 flex items-center justify-center text-amber-500 hover:bg-amber-500 hover:text-charcoal-900 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-white/5 text-gray-600 font-light text-sm">
          <p>&copy; {new Date().getFullYear()} Nays TreEat. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="bg-charcoal-900 min-h-screen selection:bg-amber-500/30 selection:text-amber-200">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <MenuPreview />
      <Gallery />
      <Testimonials />
      <WhyChooseUs />
      <Reservation />
      <MapSection />
      <Footer />
      <ReservePopup />
      <FloatingWhatsApp />
    </div>
  );
}
