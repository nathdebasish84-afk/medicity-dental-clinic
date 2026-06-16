'use client';

import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  { name: 'Rahul Sharma', text: 'Best dental clinic in Guwahati. The doctors are very professional and the treatment was painless.', rating: 5 },
  { name: 'Priya Das', text: 'Excellent service and state of the art equipment. Highly recommend Dr. Seema for implants.', rating: 5 },
  { name: 'Ankit Baruah', text: 'Very happy with my smile makeover. The results are natural and the process was smooth.', rating: 5 },
  { name: 'Megha Kalita', text: 'Friendly staff and very clean clinic. The best place for root canal treatment.', rating: 5 },
  { name: 'Suman Roy', text: 'Affordable and high quality dental care. My children love coming here.', rating: 5 },
  { name: 'Jiten Saikia', text: 'Professional multispeciality team. They handled my complex case with great precision.', rating: 5 },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-medical-royal/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-16 flex flex-col lg:flex-row items-end justify-between gap-8">
        <div>
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Patient Stories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-white leading-tight"
          >
            What Our Patients <br /> Are Saying
          </motion.h3>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="bg-white/5 border border-white/10 p-6 rounded-3xl flex items-center gap-6"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-white">4.8</p>
            <div className="flex text-yellow-400 gap-1 my-1">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} size={12} fill="currentColor" />)}
            </div>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div>
            <p className="text-white font-bold">1,800+</p>
            <p className="text-white/40 text-[10px] uppercase tracking-wider font-bold">Google Reviews</p>
          </div>
        </motion.div>
      </div>

      <div className="flex overflow-hidden group">
        <motion.div 
          animate={{ x: [0, -1920] }}
          transition={{ 
            duration: 40, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="flex gap-6 whitespace-nowrap py-4"
        >
          {[...testimonials, ...testimonials].map((t, i) => (
            <div 
              key={i} 
              className="w-[400px] glass-card p-8 rounded-3xl border border-white/5 hover:border-medical-cyan/30 transition-all group/card shrink-0"
            >
              <div className="flex items-center justify-between mb-6">
                <div className="flex text-yellow-400 gap-1">
                  {[1, 2, 3, 4, 5].map(j => <Star key={j} size={14} fill="currentColor" />)}
                </div>
                <Quote className="text-medical-cyan/20 group-hover/card:text-medical-cyan/50 transition-colors" size={24} />
              </div>
              <p className="text-white/70 text-base leading-relaxed mb-6 italic whitespace-normal">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-medical-royal/20 flex items-center justify-center text-white font-bold text-sm">
                  {t.name[0]}
                </div>
                <p className="text-white font-bold">{t.name}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
