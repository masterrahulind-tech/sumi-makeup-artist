
import React from 'react';
import * as Icons from 'lucide-react';
import { whyChooseUs } from '../data/mock';

const WhyChoose: React.FC = () => {
  return (
    <section className="py-24 bg-[#d4af37] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-[#1e1919] tracking-[0.2em] uppercase mb-4">Why Choose Sumi?</h2>
            <h3 className="text-4xl md:text-5xl font-bold mb-8">Azamgarh's Most Trusted Beauty Expert</h3>
            <p className="text-[#1e1919]/80 text-lg mb-12 leading-relaxed font-medium">
              With a 4.7★ rating and hundreds of satisfied brides, Sumi Makeup Artist brings world-class beauty services right to Azamgarh. We use only premium international products and professional techniques.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-4 border-[#1e1919] pl-6">
                <p className="text-4xl font-bold mb-1 text-[#1e1919]">437+</p>
                <p className="text-[#1e1919]/60 text-sm font-bold uppercase tracking-widest">Reviews</p>
              </div>
              <div className="border-l-4 border-[#1e1919] pl-6">
                <p className="text-4xl font-bold mb-1 text-[#1e1919]">100%</p>
                <p className="text-[#1e1919]/60 text-sm font-bold uppercase tracking-widest">Satisfied</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUs.map((item) => {
              const IconComponent = (Icons as any)[item.icon];
              return (
                <div key={item.id} className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/30 transition-all">
                  <div className="text-[#1e1919] mb-4">
                    {IconComponent && <IconComponent size={24} />}
                  </div>
                  <h4 className="font-bold text-lg mb-2 text-[#1e1919]">{item.title}</h4>
                  <p className="text-[#1e1919]/70 text-sm leading-relaxed font-medium">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
