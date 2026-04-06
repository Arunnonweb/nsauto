import { motion } from "motion/react";
import { CheckCircle2, Award, Truck, Wrench } from "lucide-react";
import { getRandomREImage } from "@/src/constants";

const badges = [
  { icon: Award, title: "Original Parts", desc: "100% genuine RE spares." },
  { icon: CheckCircle2, title: "Company Price", desc: "No hidden markups." },
  { icon: Truck, title: "Fast Delivery", desc: "Across all of Tamil Nadu." },
  { icon: Wrench, title: "Expert Advice", desc: "Free modification tips." },
];

export default function About() {
  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <img 
          src={getRandomREImage()} 
          alt="Royal Enfield Detail" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-linear-to-r from-brand-black via-brand-black/80 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-heading mb-8">
            Built for <span className="text-brand-orange">Riders</span>, <br />
            By <span className="text-brand-orange">Experts</span>
          </h2>
          <p className="text-brand-silver text-lg leading-relaxed mb-10">
            At NS Automobile, we understand the soul of a Royal Enfield. Based in Salem, 
            we've dedicated ourselves to providing motorcycle enthusiasts across Tamil Nadu 
            with the highest quality original spare parts at the most competitive company prices.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {badges.map((badge, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange shrink-0">
                  <badge.icon size={24} />
                </div>
                <div>
                  <h4 className="font-heading text-xl mb-1">{badge.title}</h4>
                  <p className="text-brand-silver text-sm">{badge.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative aspect-square rounded-3xl overflow-hidden glass-card p-4"
        >
          <img 
            src={getRandomREImage()} 
            alt="Royal Enfield Workshop" 
            className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-linear-to-t from-brand-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-10 left-10 right-10">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-brand-orange flex items-center justify-center font-heading text-3xl font-bold text-brand-black">
                10+
              </div>
              <div>
                <h4 className="font-heading text-2xl">Years of Trust</h4>
                <p className="text-brand-silver text-sm">Serving the RE community</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
