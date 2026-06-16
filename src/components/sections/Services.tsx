'use client';

import { motion } from 'framer-motion';
import { 
  Dna, 
  Sparkles, 
  Stethoscope, 
  Smile, 
  Layers, 
  Activity, 
  ChevronRight,
  Shield,
  Zap,
  Target,
  Heart,
  Calendar
} from 'lucide-react';

const services = [
  { title: 'Dental Implants', icon: Target, desc: 'Permanent solution for missing teeth using high-grade titanium.' },
  { title: 'Root Canal Treatment', icon: Zap, desc: 'Advanced painless endodontic therapy to save your natural teeth.' },
  { title: 'Braces & Orthodontics', icon: Activity, desc: 'Correcting alignment issues for children and adults.' },
  { title: 'Clear Aligners', icon: Smile, desc: 'Invisible way to straighten teeth without traditional braces.' },
  { title: 'Smile Makeover', icon: Sparkles, desc: 'Complete aesthetic enhancement for your perfect smile.' },
  { title: 'Teeth Whitening', icon: Layers, desc: 'Professional bleaching for a brighter, more confident smile.' },
  { title: 'Crowns & Bridges', icon: Shield, desc: 'Restoring damaged or missing teeth with high-quality porcelain.' },
  { title: 'Gum Treatment', icon: Heart, desc: 'Specialized care for periodontal health and healthy gums.' },
  { title: 'Wisdom Tooth Removal', icon: Stethoscope, desc: 'Safe and comfortable extraction of impacted wisdom teeth.' },
  { title: 'Pediatric Dentistry', icon: Dna, desc: 'Gentle and fun dental care for our younger patients.' },
  { title: 'Dentures', icon: Layers, desc: 'Custom-fit partial and full dentures for restored function.' },
  { title: 'Preventive Dentistry', icon: Calendar, desc: 'Regular checkups and cleaning to prevent dental issues.' },
];

export default function Services() {
  return (
    <section id="services" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Specialized Care
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Our Dental Services
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/40 max-w-2xl mx-auto"
          >
            We offer a comprehensive range of dental treatments using state-of-the-art equipment and a patient-centric approach.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-medical-royal transition-all group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-10 transition-opacity">
                <service.icon size={80} />
              </div>
              
              <div className="w-12 h-12 rounded-xl bg-medical-royal/20 flex items-center justify-center text-medical-cyan mb-6 group-hover:bg-medical-royal group-hover:text-white transition-all">
                <service.icon size={24} />
              </div>
              
              <h4 className="text-xl font-bold text-white mb-4">{service.title}</h4>
              <p className="text-white/40 text-sm leading-relaxed mb-6">{service.desc}</p>
              
              <button className="flex items-center gap-2 text-medical-cyan text-sm font-bold group-hover:gap-3 transition-all">
                Learn More <ChevronRight size={16} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
