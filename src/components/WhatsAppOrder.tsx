import { motion } from "motion/react";
import { MessageCircle, Search, Send, Truck } from "lucide-react";
import { getRandomREImage } from "@/src/constants";

const steps = [
  { icon: Search, title: "Find Your Part", desc: "Browse our categories or send us a photo of the part you need." },
  { icon: MessageCircle, title: "Message Us", desc: "Send us a WhatsApp message with the part name and your bike model." },
  { icon: Send, title: "Get Quote", desc: "We'll send you the best company price and availability instantly." },
  { icon: Truck, title: "Fast Delivery", desc: "Confirm your order and get it delivered anywhere in Tamil Nadu." },
];

export default function WhatsAppOrder() {
  return (
    <section id="order" className="py-32 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 opacity-10">
        <img 
          src={getRandomREImage()} 
          alt="Royal Enfield Ride" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand-black via-transparent to-brand-black" />
      </div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading mb-4"
          >
            Order via <span className="text-[#25D366]">WhatsApp</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-silver max-w-2xl mx-auto"
          >
            The easiest way to get original Royal Enfield spares. Just message us and we'll handle the rest.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative p-8 rounded-3xl glass-card text-center group"
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-brand-orange text-brand-black flex items-center justify-center font-heading text-2xl font-bold border-4 border-brand-black">
                {i + 1}
              </div>
              <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#25D366]/10 text-[#25D366] group-hover:bg-[#25D366] group-hover:text-brand-black transition-colors duration-500">
                <step.icon size={32} />
              </div>
              <h4 className="text-2xl font-heading mb-3">{step.title}</h4>
              <p className="text-brand-silver text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="relative p-12 rounded-[3rem] overflow-hidden bg-linear-to-br from-[#25D366] to-[#128C7E] text-brand-black text-center"
        >
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
          <h3 className="text-4xl md:text-6xl font-heading mb-6 relative z-10">Ready to Revive Your Ride?</h3>
          <p className="text-brand-black/80 font-medium mb-10 max-w-xl mx-auto relative z-10">
            Click the button below to start a conversation with our parts expert. 
            We're online and ready to help you find the perfect part.
          </p>
          <motion.a
            href="https://wa.me/918668075519?text=Hi%20NS%20Automobile,%20I'm%20looking%20for%20some%20Royal%20Enfield%20parts."
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-brand-black text-brand-white px-10 py-5 rounded-full font-bold text-xl relative z-10 shadow-2xl"
          >
            <MessageCircle size={28} className="text-[#25D366]" />
            CHAT NOW ON WHATSAPP
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
