'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Scene from '@/components/three/Scene';
import ToothModel from '@/components/three/ToothModel';
import { Phone, Calendar, ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-medical-royal/20 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-medical-cyan/10 rounded-full blur-[120px] -z-10" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-medical-cyan text-xs font-semibold mb-6">
            <span className="flex h-2 w-2 rounded-full bg-medical-cyan animate-pulse" />
            Guwahati's #1 Multispeciality Clinic
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
            Advanced Dental Care <br /> 
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-medical-royal to-medical-cyan">
              For Confident Smiles
            </span>
          </h1>
          
          <p className="text-white/60 text-lg lg:text-xl max-w-xl mb-10 leading-relaxed">
            Experience world-class dental treatments with Assam's trusted team of specialists. Over 1800+ happy patients and a 4.8★ Google rating.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Link href="#contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-medical-royal hover:bg-medical-electric text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all blue-glow cursor-pointer"
              >
                <Calendar size={20} />
                Book Appointment
              </motion.button>
            </Link>
            <motion.a
              href="tel:+919387868037"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all cursor-pointer"
            >
              <Phone size={20} />
              Call Now
            </motion.a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-10 h-10 rounded-full border-2 border-medical-deep bg-medical-royal/20 overflow-hidden flex items-center justify-center">
                  <span className="text-[10px] text-white font-bold opacity-50">User</span>
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i} className="text-yellow-400 text-sm">★</span>
                ))}
                <span className="text-white font-bold ml-1 text-sm">4.8</span>
              </div>
              <p className="text-white/40 text-xs mt-1">From 1,800+ Google Reviews</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          className="relative h-[500px] lg:h-[650px] w-full"
        >
          <Scene>
            <ToothModel />
          </Scene>

          {/* Floating labels */}
          <div className="absolute top-1/4 right-0 lg:right-10 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl glass-card animate-float">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-medical-cyan/20 flex items-center justify-center text-medical-cyan">
                <ArrowRight size={16} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Smile Makeovers</p>
                <p className="text-white/40 text-[10px]">Precision Driven</p>
              </div>
            </div>
          </div>

          <div className="absolute bottom-1/4 left-0 lg:left-10 bg-white/5 backdrop-blur-md border border-white/10 p-4 rounded-2xl glass-card animate-float [animation-delay:1.5s]">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-medical-royal/20 flex items-center justify-center text-medical-royal">
                <ArrowRight size={16} />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Dental Implants</p>
                <p className="text-white/40 text-[10px]">Natural Results</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
