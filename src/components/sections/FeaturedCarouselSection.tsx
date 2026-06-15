"use client";

import { motion } from "framer-motion";
import { useRef } from "react";

const featured = [
  {
    name: "Automate Hub Pro",
    desc: "The brain of your smart home. Connects up to 200 devices.",
    image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Vision Camera 4K",
    desc: "Crystal clear security with AI person detection.",
    image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Aura Smart Lock",
    desc: "Keyless entry redefined with 3D fingerprint scanning.",
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    name: "Lumina Smart Bulb",
    desc: "Adaptive lighting that syncs with your circadian rhythm.",
    image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

export default function FeaturedCarouselSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="py-24 bg-background-secondary border-y border-border-color overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Products</h2>
            <p className="text-text-secondary">Discover our latest innovations.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => scrollRef.current?.scrollBy({ left: -300, behavior: 'smooth' })}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              ←
            </button>
            <button 
              onClick={() => scrollRef.current?.scrollBy({ left: 300, behavior: 'smooth' })}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              →
            </button>
          </div>
        </motion.div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto gap-6 px-6 pb-10 scrollbar-hide snap-x snap-mandatory max-w-[100vw]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* Spacer for alignment */}
        <div className="min-w-[calc((100vw-1280px)/2)] flex-shrink-0 hidden xl:block"></div>
        
        {featured.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="min-w-[320px] md:min-w-[400px] h-[500px] relative rounded-3xl overflow-hidden group snap-center cursor-pointer"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
            
            <div className="absolute bottom-0 left-0 right-0 p-8 transform translate-y-4 group-hover:translate-y-0 transition-transform">
              <h3 className="text-2xl font-bold mb-2">{item.name}</h3>
              <p className="text-text-secondary mb-6 line-clamp-2">{item.desc}</p>
              <button className="px-6 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium hover:bg-white hover:text-black transition-colors">
                Learn More
              </button>
            </div>
          </motion.div>
        ))}
        <div className="min-w-[calc((100vw-1280px)/2)] flex-shrink-0 hidden xl:block"></div>
      </div>
    </section>
  );
}
