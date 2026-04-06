import { motion, AnimatePresence } from "motion/react";
import Navbar from "./components/Navbar";
import Hero3D from "./components/Hero3D";
import About from "./components/About";
import Categories from "./components/Categories";
import Stats from "./components/Stats";
import InstagramFeed from "./components/InstagramFeed";
import Modifications from "./components/Modifications";
import ImageGenerator from "./components/ImageGenerator";
import WhatsAppOrder from "./components/WhatsAppOrder";
import DeliveryMap from "./components/DeliveryMap";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingElements from "./components/FloatingElements";
import { getRandomREImage } from "./constants";

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Navbar />
      <FloatingElements />
      
      <AnimatePresence>
        <main>
          {/* Hero Section */}
          <section id="home" className="relative h-screen flex items-center px-6 overflow-hidden">
            <Hero3D />
            
            {/* Cinematic Background Overlay */}
            <div className="absolute inset-0 -z-20 opacity-30">
              <img 
                src={getRandomREImage()} 
                alt="Royal Enfield Hero" 
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/60" />
            </div>
            
            <div className="max-w-7xl mx-auto w-full relative z-10">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="max-w-3xl"
              >
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-brand-orange/10 border border-brand-orange/20 text-brand-orange text-xs font-bold tracking-[0.2em] mb-8"
                >
                  <span className="w-2 h-2 rounded-full bg-brand-orange animate-pulse" />
                  ORIGINAL ROYAL ENFIELD SPARES
                </motion.div>
                
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading mb-6 leading-[0.9]">
                  Pure <span className="text-brand-orange">Power.</span> <br />
                  Pure <span className="text-brand-orange">Parts.</span>
                </h1>
                
                <p className="text-brand-silver text-lg md:text-xl max-w-xl mb-12 leading-relaxed">
                  Original quality parts at company prices. Delivered across all of Tamil Nadu. 
                  Keep your Royal Enfield running like new.
                </p>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <motion.a
                    href="#order"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-brand-orange text-brand-black px-10 py-5 rounded-full font-bold text-lg text-center shadow-[0_0_30px_rgba(255,107,0,0.3)]"
                  >
                    ORDER ON WHATSAPP
                  </motion.a>
                  <motion.a
                    href="#categories"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="glass-card text-brand-white px-10 py-5 rounded-full font-bold text-lg text-center"
                  >
                    BROWSE PARTS
                  </motion.a>
                </div>
              </motion.div>
            </div>

            {/* Background elements */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50">
              <p className="text-[10px] font-bold tracking-[0.5em] text-brand-silver uppercase">SCROLL TO EXPLORE</p>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-px h-12 bg-linear-to-b from-brand-orange to-transparent"
              />
            </div>
          </section>

          <About />
          <Stats />
          <Categories />
          <Modifications />
          <ImageGenerator />
          <InstagramFeed />
          <WhatsAppOrder />
          <DeliveryMap />
          <Contact />
        </main>
      </AnimatePresence>

      <Footer />
    </div>
  );
}

