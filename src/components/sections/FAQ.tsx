'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  { q: 'What makes Medicity Multispeciality Dental Clinic different?', a: 'We combine a team of 11+ multispeciality specialists with state-of-the-art technology to provide comprehensive, painless, and high-quality dental care under one roof.' },
  { q: 'Do you provide dental implants?', a: 'Yes, we specialize in advanced dental implants using high-grade titanium and computer-guided precision for long-lasting, natural-looking results.' },
  { q: 'Are clear aligners available for teeth straightening?', a: 'Absolutely. We offer premium clear aligner systems that are invisible, comfortable, and highly effective for both adults and teenagers.' },
  { q: 'What are your clinic timings?', a: 'We are open daily from 9:00 AM to 8:00 PM, including weekends, to accommodate your busy schedule.' },
  { q: 'Do you treat children?', a: 'Yes, we have specialized pediatric dentists (Dr. Sowndarya Vasudevan) who are experts in handling children with gentle care and patience.' },
  { q: 'How long does a root canal treatment take?', a: 'With our advanced rotary technology, most root canal treatments can be completed in a single 45-60 minute session, ensuring a painless experience.' },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
          >
            Got Questions?
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl lg:text-5xl font-bold text-white mb-6"
          >
            Frequently Asked Questions
          </motion.h3>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl border border-white/5 overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex items-center justify-between gap-4 hover:bg-white/5 transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="text-lg font-bold text-white pr-8">{faq.q}</span>
                <div className="w-8 h-8 rounded-lg bg-medical-royal/20 flex items-center justify-center text-medical-cyan shrink-0">
                  {openIndex === i ? <Minus size={18} /> : <Plus size={18} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="p-6 pt-0 text-white/40 leading-relaxed border-t border-white/5 mt-2">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
