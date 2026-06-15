"use client";

import { motion } from "framer-motion";
import { Lightbulb, Thermometer, Blinds, Lock, Video, CalendarClock } from "lucide-react";

const controls = [
  { id: "lights", label: "Control Lights", icon: Lightbulb, active: true },
  { id: "ac", label: "Control AC", icon: Thermometer, active: false },
  { id: "curtains", label: "Control Curtains", icon: Blinds, active: false },
  { id: "doors", label: "Control Door Locks", icon: Lock, active: false },
  { id: "cameras", label: "Monitor Cameras", icon: Video, active: false },
  { id: "schedule", label: "Schedule Automation", icon: CalendarClock, active: false },
];

export default function ExperienceSection() {
  return (
    <section className="py-24 bg-background-secondary border-y border-border-color overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        {/* Left: Large Home Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative h-[500px] md:h-[600px] rounded-3xl overflow-hidden glass border border-white/10"
        >
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center mix-blend-overlay opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          
          <div className="absolute bottom-10 left-10 right-10">
            <div className="glass p-6 rounded-2xl flex items-center justify-between border border-white/20">
              <div>
                <h4 className="text-xl font-bold mb-1">Living Room</h4>
                <p className="text-sm text-text-secondary">Temperature: 24°C • Humidity: 45%</p>
              </div>
              <div className="w-16 h-10 rounded-full bg-primary/20 border border-primary p-1 flex items-center cursor-pointer">
                 <div className="w-8 h-8 rounded-full bg-primary shadow-lg translate-x-6"></div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Phone Mockup & Controls */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6">Smart Home Experience</h2>
          <p className="text-lg text-text-secondary mb-10">
            Manage your entire home from a single intuitive interface. The Automate app gives you unprecedented control and insight into your living space.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {controls.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer transition-all border ${
                  item.active 
                    ? "bg-primary/10 border-primary text-white" 
                    : "glass border-transparent text-text-secondary hover:text-white hover:border-white/20"
                }`}
              >
                <item.icon className={`w-6 h-6 ${item.active ? "text-primary" : ""}`} />
                <span className="font-medium">{item.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="mt-10"
          >
             <button className="text-primary hover:text-white transition-colors font-medium flex items-center gap-2">
                View App Features <span className="text-xl">→</span>
             </button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
