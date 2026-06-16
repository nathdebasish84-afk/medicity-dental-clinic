'use client';

import { motion } from 'framer-motion';
import Scene from '@/components/three/Scene';
import ImplantModel from '@/components/three/ImplantModel';
import { Target, Zap, Shield, Sparkles } from 'lucide-react';

const features = [
  { 
    title: 'Advanced Implant Tech', 
    desc: 'Using bio-compatible titanium for maximum strength.',
    pos: 'top-20 left-10',
    icon: Target 
  },
  { 
    title: 'Long Lasting Results', 
    desc: 'Designed to last a lifetime with proper care.',
    pos: 'bottom-20 left-10',
    icon: Shield 
  },
  { 
    title: 'Natural Appearance', 
    desc: 'Perfectly matched to your existing teeth color.',
    pos: 'top-20 right-10',
    icon: Sparkles 
  },
  { 
    title: 'Precision Placement', 
    desc: 'Computer-guided surgery for optimal results.',
    pos: 'bottom-20 right-10',
    icon: Zap 
  },
];

export default function ImplantShowcase() {
  return (
    <section className="py-24 bg-medical-deep/30 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f610_1px,transparent_1px),linear-gradient(to_bottom,#3b82f610_1px,transparent_1px)] bg-[size:60px_60px] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Featured Technology
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-6xl font-bold text-white mb-6"
          >
            Premium Dental Implants
          </motion.h3>
        </div>

        <div className="relative h-[600px] lg:h-[800px] flex items-center justify-center">
          {/* 3D Model Center */}
          <div className="w-full h-full absolute inset-0">
            <Scene>
              <ImplantModel />
            </Scene>
          </div>

          {/* Callouts */}
          <div className="absolute inset-0 hidden lg:block pointer-events-none">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: i < 2 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-100px" }}
                transition={{ delay: i * 0.2 }}
                className={`absolute ${feature.pos} max-w-[250px] pointer-events-auto`}
              >
                <div className="glass-card p-6 rounded-2xl border border-medical-royal/20 group hover:border-medical-cyan/50 transition-all">
                  <div className="w-10 h-10 rounded-lg bg-medical-royal/20 flex items-center justify-center text-medical-cyan mb-4 group-hover:scale-110 transition-transform">
                    <feature.icon size={20} />
                  </div>
                  <h4 className="text-white font-bold mb-2">{feature.title}</h4>
                  <p className="text-white/40 text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile version of features */}
          <div className="lg:hidden absolute bottom-0 left-0 right-0 grid grid-cols-1 gap-4 p-4 pointer-events-auto">
             {features.slice(0, 2).map((feature, i) => (
              <div key={feature.title} className="glass-card p-4 rounded-xl flex items-center gap-4">
                 <div className="w-8 h-8 rounded-lg bg-medical-royal/20 flex items-center justify-center text-medical-cyan">
                    <feature.icon size={16} />
                 </div>
                 <div>
                    <h4 className="text-white font-bold text-sm">{feature.title}</h4>
                    <p className="text-white/40 text-[10px]">{feature.desc}</p>
                 </div>
              </div>
             ))}
          </div>
        </div>
      </div>
    </section>
  );
}
