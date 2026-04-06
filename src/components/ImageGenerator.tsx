import { useState } from "react";
import { GoogleGenAI } from "@google/genai";
import { motion } from "motion/react";
import { Image as ImageIcon, Loader2, Download, Maximize2 } from "lucide-react";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function ImageGenerator() {
  const [prompt, setPrompt] = useState("");
  const [size, setSize] = useState<"1K" | "2K" | "4K">("1K");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const generateImage = async () => {
    if (!prompt) return;
    setLoading(true);
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-image-preview',
        contents: {
          parts: [
            {
              text: `A high-quality, cinematic photo of a Royal Enfield motorcycle: ${prompt}. Professional lighting, 8k resolution, photorealistic, automotive photography style.`,
            },
          ],
        },
        config: {
          imageConfig: {
            aspectRatio: "16:9",
            imageSize: size
          },
        },
      });

      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64EncodeString = part.inlineData.data;
          setImage(`data:image/png;base64,${base64EncodeString}`);
          break;
        }
      }
    } catch (error) {
      console.error("Image Generation Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-32 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20 text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-heading mb-4"
          >
            Visualize Your <span className="text-brand-orange">Dream Ride</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-brand-silver max-w-2xl mx-auto"
          >
            Use our AI engine to visualize custom parts or modification concepts 
            before you buy.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-card p-10 rounded-3xl"
          >
            <div className="space-y-6">
              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-orange uppercase mb-2">
                  Describe Your Concept
                </label>
                <textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g., A matte black Interceptor 650 with chrome engine guards and custom leather seat..."
                  className="w-full bg-brand-black/50 border border-white/10 rounded-xl px-4 py-3 text-brand-white h-32 focus:outline-none focus:border-brand-orange transition-colors resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold tracking-widest text-brand-orange uppercase mb-2">
                  Image Resolution
                </label>
                <div className="flex gap-4">
                  {(["1K", "2K", "4K"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`flex-1 py-2 rounded-lg font-bold text-sm transition-all ${
                        size === s ? "bg-brand-orange text-brand-black" : "bg-white/5 text-brand-silver hover:bg-white/10"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <button
                onClick={generateImage}
                disabled={loading || !prompt}
                className="w-full bg-brand-orange text-brand-black font-bold py-4 rounded-xl hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <><ImageIcon size={20} /> GENERATE VISUAL</>}
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative aspect-video rounded-3xl overflow-hidden glass-card flex items-center justify-center group"
          >
            {image ? (
              <>
                <img src={image} alt="Generated concept" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                  <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-brand-orange hover:text-brand-black transition-all">
                    <Download size={24} />
                  </button>
                  <button className="p-3 bg-white/10 backdrop-blur-md rounded-full text-white hover:bg-brand-orange hover:text-brand-black transition-all">
                    <Maximize2 size={24} />
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center p-12">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6">
                  <ImageIcon size={40} className="text-brand-silver/30" />
                </div>
                <p className="text-brand-silver font-medium">Your generated concept will appear here</p>
                <p className="text-brand-silver/50 text-xs mt-2">Enter a prompt to get started</p>
              </div>
            )}
            
            {loading && (
              <div className="absolute inset-0 bg-brand-black/80 backdrop-blur-sm flex flex-col items-center justify-center gap-4">
                <Loader2 size={48} className="text-brand-orange animate-spin" />
                <p className="text-brand-orange font-heading text-xl animate-pulse">REVVING THE ENGINE...</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
