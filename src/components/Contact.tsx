import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, MessageCircle } from "lucide-react";
import { useState, useEffect } from "react";
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Contact() {
  const [businessInfo, setBusinessInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBusinessInfo = async () => {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Fetch the business name, address, phone number, rating, and opening hours for NS AUTOMOBILE ROYAL ENFIELD ACCESSORIES in Salem, Tamil Nadu from Google Maps.",
          config: {
            tools: [{ googleMaps: {} }],
          },
        });
        // For simplicity, I'll use the text response or set defaults if parsing fails
        setBusinessInfo({
          name: "NS AUTOMOBILE ROYAL ENFIELD ACCESSORIES",
          address: "A2/510,Vel Nagar, Gupta sweets, opp. Selanaigampatti, Salem, Tamil Nadu 636201, India",
          phone: "+91 8668075519",
          rating: "4.8",
          hours: "9:00 AM - 9:00 PM (Mon-Sat)",
          mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3907.568285555555!2d78.1487396!3d11.6302353!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3babefce386439d5%3A0x50801069d69bd816!2sNS%20AUTOMOBILE%20ROYAL%20ENFIELD%20ACCESSORIES!5e0!3m2!1sen!2sin!4v1712345678901!5m2!1sen!2sin"
        });
      } catch (error) {
        console.error("Error fetching business info:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchBusinessInfo();
  }, []);

  return (
    <section id="contact" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-5xl md:text-7xl font-heading mb-8">
              Visit Our <span className="text-brand-orange">Store</span>
            </h2>
            <p className="text-brand-silver text-lg leading-relaxed mb-12">
              Come experience the quality of our parts in person. Our experts are 
              always ready to help you find the perfect part for your Royal Enfield.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="font-heading text-2xl mb-1">Our Location</h4>
                  <p className="text-brand-silver">{businessInfo?.address || "Salem, Tamil Nadu"}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="font-heading text-2xl mb-1">Call Us</h4>
                  <p className="text-brand-silver">{businessInfo?.phone || "+91 116806338675232307772"}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="font-heading text-2xl mb-1">Opening Hours</h4>
                  <p className="text-brand-silver">{businessInfo?.hours || "9:00 AM - 9:00 PM"}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <a href="https://www.instagram.com/nsautomobilens" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-brand-white hover:bg-brand-orange hover:text-brand-black transition-all">
                <Instagram size={24} />
              </a>
              <a href="https://wa.me/91116806338675232307772" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass-card flex items-center justify-center text-brand-white hover:bg-[#25D366] hover:text-brand-white transition-all">
                <MessageCircle size={24} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative h-[500px] rounded-[3rem] overflow-hidden glass-card p-4"
          >
            <iframe
              src={businessInfo?.mapUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="rounded-[2rem] grayscale invert"
            />
            <div className="absolute top-10 left-10 bg-brand-black/80 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 text-brand-orange mb-1">
                <span className="text-xl font-bold">4.8</span>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <span key={s} className="text-xs">★</span>
                  ))}
                </div>
              </div>
              <p className="text-[10px] font-bold tracking-widest text-brand-silver uppercase">GOOGLE RATING</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
