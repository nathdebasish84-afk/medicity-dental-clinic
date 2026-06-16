'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Award, Clock, Users } from 'lucide-react';

const stats = [
  { label: 'Patient Reviews', value: '1800+', icon: Users },
  { label: 'Google Rating', value: '4.8★', icon: Award },
  { label: 'Daily Open', value: '9AM - 8PM', icon: Clock },
  { label: 'Specialists', value: '11+', icon: ShieldCheck },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase">Why Patients Trust Medicity</h2>
            <h3 className="text-4xl lg:text-5xl font-bold text-white mb-8 leading-tight">
              One of Guwahati's Leading <br /> Dental Care Centers
            </h3>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Medicity Multispeciality Dental Clinic is located in Ulubari, offering advanced treatments using modern technology and experienced specialists. We pride ourselves on delivering painless and effective dental solutions tailored to your unique needs.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-medical-royal/50 transition-colors group"
                >
                  <stat.icon className="text-medical-cyan mb-4 group-hover:scale-110 transition-transform" size={24} />
                  <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                  <p className="text-white/40 text-xs font-medium uppercase tracking-wider">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-medical-deep via-transparent to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center bg-medical-royal/10">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-medical-cyan/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <ShieldCheck className="text-medical-cyan" size={40} />
                  </div>
                  <h4 className="text-2xl font-bold text-white mb-2">Advanced Technology</h4>
                  <p className="text-white/40">We use the latest dental equipment for precise diagnosis and treatment.</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-medical-royal rounded-3xl -z-10 blur-2xl opacity-50" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
