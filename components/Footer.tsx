
import React from 'react';
import { Instagram, Facebook, Youtube } from 'lucide-react';
import { studioInfo } from '../data/mock';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#1e1919] text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-2xl font-bold tracking-tight mb-2 uppercase">
              SUMI MAKEUP ARTIST
            </h2>
            <p className="text-[#d4af37] text-[10px] uppercase tracking-[0.3em] font-bold mb-6">
              Bridal Expert & Beauty Parlour
            </p>
            <p className="text-white/50 text-sm max-w-sm leading-relaxed mb-8">
              The premier beauty destination in Azamgarh for brides and beauty enthusiasts. Dedicated to providing long-lasting, elegant, and professional makeup services.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:text-[#1e1919] transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:text-[#1e1919] transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-[#d4af37] hover:text-[#1e1919] transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Navigation</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#academy" className="hover:text-white transition-colors">Academy</a></li>
              <li><a href="#packages" className="hover:text-white transition-colors">Pricing</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm">Location</h4>
            <ul className="space-y-4 text-white/50 text-sm font-medium">
              <li>Open Daily: {studioInfo.hours.currentStatus}</li>
              <li>Azamgarh, Uttar Pradesh</li>
              <li>{studioInfo.address.line1}</li>
              <li><a href={`tel:${studioInfo.phone}`} className="text-[#d4af37] font-bold">{studioInfo.phone}</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-xs text-white/30 font-bold uppercase tracking-widest space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} Sumi Makeup Artist. All Rights Reserved.</p>
          <div className="flex space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[8px] font-medium uppercase tracking-[0.4em] text-white/10">
            {/* HIGHLIGHT START: website designed by saveragraphics a sindhuragroup company */}
            website designed by <span className="text-[#d4af37]/30">saveragraphics</span> a <span className="text-white/20 italic font-serif lowercase tracking-normal px-1">sindhuragroup</span> company
            {/* HIGHLIGHT END */}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
