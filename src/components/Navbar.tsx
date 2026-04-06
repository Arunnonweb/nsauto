import { motion } from "motion/react";
import { ShoppingCart, Menu, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/src/lib/utils";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        isScrolled ? "bg-brand-black/80 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
      )}
    >
      <div className="flex items-center gap-2">
        <div className="w-10 h-10 bg-brand-orange rounded-lg flex items-center justify-center font-heading text-2xl font-bold text-brand-black">
          NS
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-heading leading-none">NS AUTOMOBILE</h1>
          <p className="text-[10px] text-brand-orange font-medium tracking-[0.2em] uppercase">Royal Enfield Spares</p>
        </div>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {["Home", "About", "Categories", "Modifications", "Contact"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium uppercase tracking-widest hover:text-brand-orange transition-colors"
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a 
          href="https://wa.me/918668075519" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-2 bg-brand-orange text-brand-black px-4 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform"
        >
          <Phone size={16} />
          ORDER NOW
        </a>
        <button className="md:hidden text-white">
          <Menu size={24} />
        </button>
      </div>
    </motion.nav>
  );
}
