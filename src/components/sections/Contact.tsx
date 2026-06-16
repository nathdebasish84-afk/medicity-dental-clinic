'use client';

import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Send, MessageCircle } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-medical-royal/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <motion.h2 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-medical-cyan font-bold tracking-widest text-sm mb-4 uppercase"
            >
              Get In Touch
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl lg:text-5xl font-bold text-white mb-8"
            >
              Ready To Start Your <br /> Smile Journey?
            </motion.h3>
            
            <div className="space-y-8 mt-12">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-medical-royal/20 flex items-center justify-center text-medical-cyan shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Clinic Address</h4>
                  <p className="text-white/40 leading-relaxed">
                    Petrol Pump, GS Road, near Ulubari, <br />
                    Manipuri Rajbari, Ulubari, <br />
                    Guwahati, Assam 781008
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-medical-cyan/20 flex items-center justify-center text-medical-cyan shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Phone & Emergency</h4>
                  <p className="text-white/40 leading-relaxed">+91 93878 68037</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-2xl bg-medical-royal/20 flex items-center justify-center text-medical-cyan shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg mb-1">Opening Hours</h4>
                  <p className="text-white/40 leading-relaxed">Daily: 9:00 AM – 8:00 PM</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="tel:+919387868037"
                className="bg-medical-royal text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all blue-glow"
              >
                <Phone size={20} /> Call Now
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/919387868037"
                className="bg-[#25D366] text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 transition-all"
              >
                <MessageCircle size={20} /> WhatsApp
              </motion.a>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass-card p-10 rounded-3xl border border-white/5 relative"
          >
            <h4 className="text-2xl font-bold text-white mb-8 text-center">Request An Appointment</h4>
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-1">Full Name</label>
                  <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-medical-cyan transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-1">Phone Number</label>
                  <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-medical-cyan transition-colors" placeholder="+91 00000 00000" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-1">Select Service</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-medical-cyan transition-colors appearance-none">
                  <option className="bg-medical-deep">Dental Implants</option>
                  <option className="bg-medical-deep">Root Canal Treatment</option>
                  <option className="bg-medical-deep">Clear Aligners</option>
                  <option className="bg-medical-deep">Other</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-white/40 text-xs font-bold uppercase tracking-wider ml-1">Additional Message</label>
                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 text-white focus:outline-none focus:border-medical-cyan transition-colors" placeholder="Tell us about your dental concerns..."></textarea>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-gradient-to-r from-medical-royal to-medical-electric text-white py-5 rounded-xl font-bold flex items-center justify-center gap-3 transition-all blue-glow"
              >
                Send Request <Send size={20} />
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
