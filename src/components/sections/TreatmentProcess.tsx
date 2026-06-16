'use client';

import { motion } from 'framer-motion';

const steps = [
  { step: '01', title: 'Consultation', desc: 'Detailed discussion about your dental concerns and goals.' },
  { step: '02', title: 'Diagnosis', desc: 'Thorough examination using advanced digital X-rays and imaging.' },
  { step: '03', title: 'Treatment Planning', desc: 'Customized treatment plan with clear timelines and costs.' },
  { step: '04', title: 'Procedure', desc: 'Executing the treatment with precision and maximum comfort.' },
  { step: '05', title: 'Aftercare', desc: 'Comprehensive follow-up care to ensure long-lasting results.' },
];

export default function TreatmentProcess() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Our Workflow
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Your Journey To A Perfect Smile
          </motion.h3>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10 hidden lg:block" />
          
          <div className="space-y-12 lg:space-y-0 relative">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-100px" }}
                className={`flex flex-col lg:flex-row items-center gap-8 lg:gap-0 ${i % 2 === 0 ? '' : 'lg:flex-row-reverse'}`}
              >
                {/* Content */}
                <div className={`lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-24 lg:text-right' : 'lg:pl-24 lg:text-left'}`}>
                  <div className={`p-8 rounded-3xl glass-card border border-white/5 relative group hover:border-medical-royal/50 transition-all ${i % 2 === 0 ? 'lg:after:content-[""] lg:after:absolute lg:after:top-1/2 lg:after:-right-3 lg:after:-translate-y-1/2 lg:after:w-6 lg:after:h-6 lg:after:bg-medical-deep lg:after:border-l lg:after:border-b lg:after:border-white/10 lg:after:rotate-[-135deg]' : 'lg:after:content-[""] lg:after:absolute lg:after:top-1/2 lg:after:-left-3 lg:after:-translate-y-1/2 lg:after:w-6 lg:after:h-6 lg:after:bg-medical-deep lg:after:border-l lg:after:border-b lg:after:border-white/10 lg:after:rotate-[45deg]'}`}>
                    <span className="text-medical-cyan font-black text-4xl opacity-20 group-hover:opacity-100 transition-opacity mb-4 block">{s.step}</span>
                    <h4 className="text-2xl font-bold text-white mb-4">{s.title}</h4>
                    <p className="text-white/40 leading-relaxed">{s.desc}</p>
                  </div>
                </div>

                {/* Dot on line */}
                <div className="relative z-10 w-12 h-12 rounded-full bg-medical-deep border-4 border-medical-royal blue-glow hidden lg:flex items-center justify-center shrink-0">
                   <div className="w-2 h-2 rounded-full bg-medical-cyan animate-pulse" />
                </div>

                {/* Empty space for alternate sides */}
                <div className="lg:w-1/2 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
