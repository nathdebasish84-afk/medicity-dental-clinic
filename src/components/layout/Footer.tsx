'use client';

import Link from 'next/link';
import { Globe, Camera, MessageSquare, Share2, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-medical-deep pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-medical-royal rounded-lg flex items-center justify-center blue-glow">
                <span className="text-white font-bold text-xl">M</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-bold text-lg leading-tight">MEDICITY</span>
                <span className="text-medical-cyan text-[10px] tracking-widest font-medium">DENTAL CLINIC</span>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Guwahati's trusted multispeciality dental clinic offering advanced treatments with 11+ specialists and state-of-the-art technology.
            </p>
            <div className="flex gap-4">
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-medical-royal hover:text-white transition-all">
                <Globe size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-medical-royal hover:text-white transition-all">
                <Camera size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-medical-royal hover:text-white transition-all">
                <MessageSquare size={18} />
              </Link>
              <Link href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:bg-medical-royal hover:text-white transition-all">
                <Share2 size={18} />
              </Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Home</Link></li>
              <li><Link href="#about" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">About Us</Link></li>
              <li><Link href="#services" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Our Services</Link></li>
              <li><Link href="#doctors" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Our Doctors</Link></li>
              <li><Link href="#testimonials" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Testimonials</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Our Services</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Dental Implants</Link></li>
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Root Canal Treatment</Link></li>
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Clear Aligners</Link></li>
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Smile Makeover</Link></li>
              <li><Link href="#" className="text-white/40 hover:text-medical-cyan transition-colors text-sm">Teeth Whitening</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-8">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-white/40 text-sm">Address:</span>
                <span className="text-white/60 text-sm">GS Road, near Ulubari, Guwahati</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/40 text-sm">Phone:</span>
                <span className="text-white/60 text-sm">+91 93878 68037</span>
              </li>
              <li className="flex gap-3">
                <span className="text-white/40 text-sm">Hours:</span>
                <span className="text-white/60 text-sm">Daily 9 AM – 8 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:row items-center justify-between gap-6">
          <p className="text-white/20 text-xs">
            © {new Date().getFullYear()} Medicity Multispeciality Dental Clinic. All Rights Reserved.
          </p>
          <p className="text-white/20 text-xs flex items-center gap-1">
            Made with <Heart size={10} className="text-medical-royal" /> for Guwahati
          </p>
        </div>
      </div>
    </footer>
  );
}
