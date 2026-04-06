import { motion } from "motion/react";
import { Instagram, MessageCircle, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 px-6 bg-brand-black border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center font-heading text-2xl font-bold text-brand-black">
              NS
            </div>
            <div>
              <h1 className="text-xl font-heading leading-none">NS AUTOMOBILE</h1>
              <p className="text-[10px] text-brand-orange font-medium tracking-[0.2em] uppercase">Royal Enfield Spares</p>
            </div>
          </div>
          <p className="text-brand-silver text-sm leading-relaxed">
            Premium Royal Enfield spare parts and accessories in Tamil Nadu. 
            Original quality parts at company prices, delivered across the state.
          </p>
          <div className="flex gap-4">
            <a href="https://www.instagram.com/nsautomobilens" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-brand-white hover:bg-brand-orange hover:text-brand-black transition-all">
              <Instagram size={20} />
            </a>
            <a href="https://wa.me/918668075519" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg glass-card flex items-center justify-center text-brand-white hover:bg-[#25D366] hover:text-brand-white transition-all">
              <MessageCircle size={20} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-xl font-heading mb-8">Quick Links</h4>
          <ul className="space-y-4">
            {["Home", "About", "Categories", "Modifications", "Contact"].map((item) => (
              <li key={item}>
                <a href={`#${item.toLowerCase()}`} className="text-brand-silver text-sm hover:text-brand-orange transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-heading mb-8">Categories</h4>
          <ul className="space-y-4">
            {["Engine Parts", "Electrical & Lights", "Body & Frame", "Brakes & Wheels", "Filters & Fluids", "Accessories"].map((item) => (
              <li key={item}>
                <a href="#categories" className="text-brand-silver text-sm hover:text-brand-orange transition-colors">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xl font-heading mb-8">Contact Info</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-brand-silver text-sm">
              <MapPin size={18} className="text-brand-orange shrink-0" />
              <span>Salem, Tamil Nadu</span>
            </li>
            <li className="flex items-center gap-3 text-brand-silver text-sm">
              <Phone size={18} className="text-brand-orange shrink-0" />
              <span>+91 116806338675232307772</span>
            </li>
            <li className="flex items-center gap-3 text-brand-silver text-sm">
              <Mail size={18} className="text-brand-orange shrink-0" />
              <span>contact@nsautomobile.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-brand-silver text-xs">
          © 2026 NS AUTOMOBILE. All rights reserved.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-brand-silver text-xs hover:text-brand-orange transition-colors">Privacy Policy</a>
          <a href="#" className="text-brand-silver text-xs hover:text-brand-orange transition-colors">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
