import { motion } from "motion/react";
import { MapPin } from "lucide-react";

const cities = [
  { name: "Chennai", x: "80%", y: "15%" },
  { name: "Coimbatore", x: "20%", y: "60%" },
  { name: "Madurai", x: "45%", y: "75%" },
  { name: "Salem", x: "40%", y: "45%" },
  { name: "Trichy", x: "55%", y: "60%" },
  { name: "Tirunelveli", x: "35%", y: "90%" },
  { name: "Vellore", x: "65%", y: "25%" },
  { name: "Erode", x: "30%", y: "50%" },
];

export default function DeliveryMap() {
  return (
    <section id="delivery" className="py-32 px-6 bg-brand-black/80">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-5xl md:text-7xl font-heading mb-8">
            Pan <span className="text-brand-orange">Tamil Nadu</span> <br />
            Delivery Coverage
          </h2>
          <p className="text-brand-silver text-lg leading-relaxed mb-10">
            No matter where you are in Tamil Nadu, we've got you covered. 
            From the bustling streets of Chennai to the hills of Coimbatore, 
            we deliver original Royal Enfield spares right to your doorstep.
          </p>
          
          <div className="space-y-6">
            {[
              "Same-day dispatch for in-stock items",
              "Secure packaging to prevent damage",
              "Real-time tracking for all orders",
              "Cash on delivery available in select cities",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 text-brand-white font-medium"
              >
                <div className="w-6 h-6 rounded-full bg-brand-orange/20 flex items-center justify-center text-brand-orange">
                  <div className="w-2 h-2 rounded-full bg-brand-orange" />
                </div>
                {item}
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative aspect-square glass-card rounded-[3rem] p-12 overflow-hidden"
        >
          {/* Stylized Map Placeholder */}
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <div className="relative w-full h-full border-2 border-brand-orange/20 rounded-2xl flex items-center justify-center">
            <div className="absolute inset-0 opacity-20">
              <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-orange">
                <path d="M50 10 L80 30 L90 70 L60 90 L20 80 L10 40 Z" />
              </svg>
            </div>
            
            {cities.map((city, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="absolute flex flex-col items-center group"
                style={{ left: city.x, top: city.y }}
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  className="relative"
                >
                  <MapPin size={32} className="text-brand-orange drop-shadow-[0_0_10px_rgba(255,107,0,0.5)]" />
                  <div className="absolute inset-0 bg-brand-orange rounded-full blur-md opacity-30 animate-pulse" />
                </motion.div>
                <span className="mt-2 bg-brand-black/80 text-brand-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {city.name}
                </span>
              </motion.div>
            ))}
            
            <div className="text-center relative z-10">
              <h4 className="text-4xl font-heading text-brand-orange mb-2">38+</h4>
              <p className="text-brand-silver text-xs font-bold tracking-widest">DISTRICTS COVERED</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
