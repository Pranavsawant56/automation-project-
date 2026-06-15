"use client";

import { motion } from "framer-motion";
import { HeadphonesIcon, Mic, Smartphone, Globe, Cloud, Leaf, Wrench, ShieldCheck } from "lucide-react";

const features = [
  { title: "24x7 Support", desc: "Always here when you need us.", icon: HeadphonesIcon },
  { title: "Voice Assistant", desc: "Works with Alexa & Google.", icon: Mic },
  { title: "Mobile App Control", desc: "Manage everything from your phone.", icon: Smartphone },
  { title: "Remote Access", desc: "Control devices from anywhere.", icon: Globe },
  { title: "Cloud Connectivity", desc: "Secure & fast data sync.", icon: Cloud },
  { title: "Energy Saving", desc: "Reduce electricity bills easily.", icon: Leaf },
  { title: "Easy Installation", desc: "Zero damage, quick setup.", icon: Wrench },
  { title: "Advanced Security", desc: "Bank-level encryption standards.", icon: ShieldCheck },
];

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-background-secondary relative border-y border-border-color">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold mb-4">Why Choose Automate?</h2>
          <p className="text-text-secondary">Engineered for reliability, security, and elegance.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05 }}
              className="glass p-6 rounded-2xl flex flex-col items-center text-center group hover:bg-white/5 transition-all hover:shadow-[0_0_25px_rgba(6,182,212,0.15)] hover:border-secondary/50"
            >
              <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-inner">
                <feature.icon className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
              <p className="text-sm text-text-secondary">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
