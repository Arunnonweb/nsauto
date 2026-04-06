import { motion } from "motion/react";
import { Instagram, Heart, MessageCircle } from "lucide-react";
import { RE_IMAGES } from "@/src/constants";

const posts = RE_IMAGES.map((img, i) => ({
  id: i + 1,
  img: img,
  likes: Math.floor(Math.random() * 200) + 50,
  comments: Math.floor(Math.random() * 30) + 5,
}));

export default function InstagramFeed() {
  return (
    <section id="instagram" className="py-32 px-6 bg-brand-black/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-heading mb-4"
            >
              Live <span className="text-brand-orange">Feed</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="text-brand-silver"
            >
              Follow us on Instagram for the latest parts and custom builds.
            </motion.p>
          </div>
          <motion.a
            href="https://www.instagram.com/nsautomobilens"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 bg-linear-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white px-6 py-3 rounded-xl font-bold text-sm"
          >
            <Instagram size={20} />
            FOLLOW @NSAUTOMOBILENS
          </motion.a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 md:gap-8">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="group relative aspect-square rounded-2xl overflow-hidden glass-card"
            >
              <img 
                src={post.img} 
                alt={`Instagram post ${post.id}`} 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Heart size={20} fill="white" />
                  {post.likes}
                </div>
                <div className="flex items-center gap-2 text-white font-bold">
                  <MessageCircle size={20} fill="white" />
                  {post.comments}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
