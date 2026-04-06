import { motion } from "motion/react";
import { 
  Settings, 
  Zap, 
  Shield, 
  Disc, 
  Filter, 
  Wrench 
} from "lucide-react";
import { cn } from "@/src/lib/utils";

const categories = [
  { name: "Engine Parts", icon: Settings, desc: "Pistons, valves, and core engine components." },
  { name: "Electrical & Lights", icon: Zap, desc: "Headlights, indicators, and wiring harnesses." },
  { name: "Body & Frame", icon: Shield, desc: "Tanks, fenders, and structural parts." },
  { name: "Brakes & Wheels", icon: Disc, desc: "Brake pads, discs, and alloy wheels." },
  { name: "Filters & Fluids", icon: Filter, desc: "Oil filters, air filters, and premium lubricants." },
  { name: "Accessories", icon: Wrench, desc: "Custom seats, crash guards, and more." },
];

function CategoryCard({ category, index }: { category: typeof categories[0], index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="group relative p-8 rounded-2xl glass-card overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-brand-orange scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500" />
      
      <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-xl bg-brand-orange/10 text-brand-orange group-hover:bg-brand-orange group-hover:text-brand-black transition-colors duration-500">
        <category.icon size={32} />
      </div>
      
      <h3 className="text-2xl font-heading mb-3 group-hover:text-brand-orange transition-colors">
        {category.name}
      </h3>
      <p className="text-brand-silver text-sm leading-relaxed">
        {category.desc}
      </p>
      
      <motion.div 
        className="mt-6 flex items-center gap-2 text-xs font-bold tracking-widest text-brand-orange opacity-0 group-hover:opacity-100 transition-opacity"
      >
        BROWSE PARTS <span className="text-lg">→</span>
      </motion.div>
    </motion.div>
  );
}

export default function Categories() {
  return (
    <section id="categories" className="py-32 px-6 relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 -z-10 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading mb-4"
          >
            Precision <span className="text-brand-orange">Categories</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-silver max-w-2xl mx-auto"
          >
            Explore our extensive range of 100% original Royal Enfield spare parts, 
            categorized for your convenience.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => (
            <CategoryCard key={cat.name} category={cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
