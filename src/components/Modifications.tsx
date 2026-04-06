import { motion } from "motion/react";
import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { Sparkles, Loader2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { getRandomREImage } from "@/src/constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function Modifications() {
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("Classic 350");

  const getAiSuggestion = async () => {
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Give me 3 expert modification suggestions for a Royal Enfield ${model}. Focus on performance, aesthetics, and comfort. Keep it professional and exciting for a motorcycle enthusiast.`,
      });
      setSuggestion(response.text || "No suggestions found.");
    } catch (error) {
      console.error("Gemini Error:", error);
      setSuggestion("Failed to get suggestions. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="modifications" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading mb-4"
          >
            Custom <span className="text-brand-orange">Modifications</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-silver max-w-2xl mx-auto"
          >
            Transform your ride into a masterpiece with our expert modification 
            suggestions and original accessories.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card p-10 rounded-3xl"
          >
            <h3 className="text-3xl font-heading mb-6 flex items-center gap-3">
              <Sparkles className="text-brand-orange" />
              AI Modification Expert
            </h3>
            <p className="text-brand-silver mb-8">
              Select your model and get personalized modification ideas generated 
              by our AI expert trained on Royal Enfield trends.
            </p>
            
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-orange uppercase mb-2">
                  Select Your Model
                </label>
                <select 
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-brand-white focus:outline-none focus:border-brand-orange transition-colors"
                >
                  {["Classic 350", "Bullet 350", "Himalayan", "Interceptor 650", "Continental GT", "Meteor 350", "Hunter 350"].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
              
              <button
                onClick={getAiSuggestion}
                disabled={loading}
                className="w-full bg-brand-orange text-brand-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : "GET SUGGESTIONS"}
              </button>
            </div>

            {suggestion && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 p-6 bg-brand-orange/5 border border-brand-orange/20 rounded-2xl prose prose-invert prose-orange max-w-none"
              >
                <ReactMarkdown>{suggestion}</ReactMarkdown>
              </motion.div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 gap-8">
            {[
              { title: "The Urban Scrambler", img: getRandomREImage() },
              { title: "The Highway Cruiser", img: getRandomREImage() },
            ].map((mod, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.2 }}
                className="group relative h-64 rounded-3xl overflow-hidden glass-card"
              >
                <img 
                  src={mod.img} 
                  alt={mod.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-linear-to-t from-brand-black via-brand-black/20 to-transparent opacity-60" />
                <div className="absolute bottom-8 left-8">
                  <h4 className="text-3xl font-heading text-brand-white">{mod.title}</h4>
                  <p className="text-brand-orange text-sm font-bold tracking-widest mt-1">VIEW MODS →</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
