"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "Homeowner",
    text: "The Automate Hub changed everything. I control my entire house from my phone while traveling.",
    image: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    name: "David Chen",
    role: "Tech Enthusiast",
    text: "The responsiveness of the app and the hardware build quality are just on another level. Very premium.",
    image: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    name: "Emily Rodriguez",
    role: "Interior Designer",
    text: "Finally, smart home products that actually look good on the walls. The glass finishes are beautiful.",
    image: "https://randomuser.me/api/portraits/women/68.jpg"
  },
  {
    name: "Michael Chang",
    role: "Architect",
    text: "I recommend Automate to all my clients. The setup is flawless and the integrations are deep.",
    image: "https://randomuser.me/api/portraits/men/46.jpg"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 relative overflow-hidden bg-background-secondary border-y border-border-color">
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
        <h2 className="text-4xl font-bold mb-4">What Our Clients Say</h2>
        <p className="text-text-secondary">Thousands of happy homes powered by Automate.</p>
      </div>

      <div className="relative flex w-full flex-col justify-center overflow-hidden">
        <div className="absolute left-0 top-0 z-10 h-full w-[100px] bg-gradient-to-r from-background-secondary to-transparent md:w-[200px]"></div>
        <div className="absolute right-0 top-0 z-10 h-full w-[100px] bg-gradient-to-l from-background-secondary to-transparent md:w-[200px]"></div>

        <motion.div
          animate={{ x: [0, -1035] }}
          transition={{
            repeat: Infinity,
            ease: "linear",
            duration: 25,
          }}
          className="flex w-max gap-6 px-4"
        >
          {[...testimonials, ...testimonials, ...testimonials].map((item, idx) => (
            <div
              key={idx}
              className="w-[350px] glass p-8 rounded-3xl border border-white/10 hover:border-primary/50 transition-colors"
            >
              <div className="flex gap-1 mb-6">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                ))}
              </div>
              <p className="text-lg mb-8 line-clamp-4">"{item.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-full border border-white/20" />
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-xs text-text-secondary">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
