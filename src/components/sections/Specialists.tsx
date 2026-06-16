'use client';

import { motion } from 'framer-motion';
import { Globe, Mail } from 'lucide-react';

const doctors = [
  { name: 'Dr. Seema Baruah', specialty: 'Prosthodontist & Implantologist', exp: '15+ Years' },
  { name: 'Dr. Lipshikha Talukdar', specialty: 'Orthodontics & Dentofacial Orthopaedics', exp: '10+ Years' },
  { name: 'Dr. Dimpy Das', specialty: 'Endodontics & Conservative Dentistry', exp: '8+ Years' },
  { name: 'Dr. Shafi MD Anisul Ambia Mazumdar', specialty: 'Oral & Maxillofacial Surgery', exp: '12+ Years' },
  { name: 'Dr. Sowndarya Vasudevan', specialty: 'Pediatric Dentistry', exp: '7+ Years' },
  { name: 'Dr. Shuvadeep Dutta', specialty: 'General Dentistry', exp: '6+ Years' },
  { name: 'Dr. Meghna Sharmah', specialty: 'Cosmetic Dentistry', exp: '5+ Years' },
  { name: 'Dr. Shyamoli Mahanta', specialty: 'Periodontics', exp: '9+ Years' },
  { name: 'Dr. Gargi Sarma', specialty: 'Endodontics', exp: '7+ Years' },
  { name: 'Dr. Monami Bujarbaruah', specialty: 'Prosthodontics', exp: '6+ Years' },
  { name: 'Dr. Priyanka Das', specialty: 'General & Aesthetic Dentistry', exp: '5+ Years' },
];

export default function Specialists() {
  return (
    <section id="doctors" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Expert Team
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Meet Our Specialists
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-white/40 max-w-2xl mx-auto"
          >
            Our team consists of highly qualified multispeciality doctors dedicated to providing the best dental care.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {doctors.map((doctor, i) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              whileHover={{ y: -5 }}
              className="glass-card p-6 rounded-3xl border border-white/5 hover:border-medical-royal/50 transition-all group"
            >
              <div className="aspect-[4/5] rounded-2xl bg-medical-royal/10 mb-6 relative overflow-hidden flex items-center justify-center">
                 <div className="text-white/20 uppercase tracking-tighter text-6xl font-black rotate-[-15deg] select-none">
                    DR.
                 </div>
                 <div className="absolute bottom-4 right-4 flex gap-2 translate-y-12 group-hover:translate-y-0 transition-transform">
                    <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-medical-cyan flex items-center justify-center text-white transition-colors">
                       <Globe size={14} />
                    </button>
                    <button className="w-8 h-8 rounded-full bg-white/10 hover:bg-medical-royal flex items-center justify-center text-white transition-colors">
                       <Mail size={14} />
                    </button>
                 </div>
              </div>
              
              <h4 className="text-lg font-bold text-white mb-1 group-hover:text-medical-cyan transition-colors">{doctor.name}</h4>
              <p className="text-medical-cyan/60 text-xs font-semibold mb-3 uppercase tracking-wider">{doctor.specialty}</p>
              <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                 <span className="text-white/30 text-[10px] font-bold uppercase">Experience</span>
                 <span className="text-white font-bold text-xs">{doctor.exp}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
