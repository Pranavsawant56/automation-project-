"use client";

import { motion, Variants } from "framer-motion";
import { ArrowRight, Lock, ToggleLeft, Video, Camera, Zap, Blinds, Activity, Lightbulb } from "lucide-react";

const products = [
  { name: "Smart Door Lock", desc: "Keyless entry with fingerprint & PIN.", icon: Lock, color: "from-blue-500/20 to-blue-500/5", image: "https://images.unsplash.com/photo-1558002038-1055907df827?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "Smart Switch", desc: "Touch & voice controlled switches.", icon: ToggleLeft, color: "from-cyan-500/20 to-cyan-500/5", image: "https://images.unsplash.com/photo-1558442074-3c19857bc1dc?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "Video Doorbell", desc: "See who's at the door from anywhere.", icon: Video, color: "from-purple-500/20 to-purple-500/5", image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=400&q=80" },
  { name: "Security Camera", desc: "360° AI tracking night vision.", icon: Camera, color: "from-rose-500/20 to-rose-500/5", image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "Smart Plug", desc: "Control heavy appliances easily.", icon: Zap, color: "from-yellow-500/20 to-yellow-500/5", image: "https://images.unsplash.com/photo-1558089687-f282ffcbc126?auto=format&fit=crop&w=400&q=80" },
  { name: "Curtain Controller", desc: "Automate your daily sunlight.", icon: Blinds, color: "from-emerald-500/20 to-emerald-500/5", image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "Motion Sensors", desc: "Trigger lights and alarms instantly.", icon: Activity, color: "from-orange-500/20 to-orange-500/5", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
  { name: "Smart Lighting", desc: "16 million colors to match your mood.", icon: Lightbulb, color: "from-pink-500/20 to-pink-500/5", image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" },
];

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function ProductsGridSection() {
  return (
    <section id="products" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Experience True Automation</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Explore our range of premium smart home devices designed to seamlessly integrate into your daily life.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {products.map((product, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative glass p-6 rounded-3xl transition-all duration-300 hover:shadow-[0_10px_30px_rgba(59,130,246,0.1)] border hover:border-primary/50 overflow-hidden cursor-pointer flex flex-col h-full"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${product.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
              
              <div className="relative z-10 flex-grow">
                <div className="h-40 w-full rounded-2xl overflow-hidden mb-6 relative">
                  <div className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-500" style={{ backgroundImage: `url(${product.image})` }}></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent pointer-events-none"></div>
                  <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-background/50 backdrop-blur-md flex items-center justify-center border border-white/10 group-hover:bg-primary/50 transition-colors">
                    <product.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-white transition-colors">{product.name}</h3>
                <p className="text-text-secondary text-sm mb-6">{product.desc}</p>
              </div>

              <div className="relative z-10 mt-auto flex items-center justify-between border-t border-white/5 pt-4">
                <span className="text-sm font-medium text-text-secondary group-hover:text-primary transition-colors">View Details</span>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary transition-colors">
                  <ArrowRight className="w-4 h-4 text-text-secondary group-hover:text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
