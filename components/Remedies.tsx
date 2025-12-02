import React from 'react';
import { REMEDIES } from '../constants';

export const Remedies: React.FC = () => {
  return (
    <section id="remedies" className="py-20 bg-primary text-white relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="font-serif text-4xl md:text-5xl font-bold leading-tight">
              Ancient Wisdom, <br />
              <span className="text-secondary">Modern Glow</span>
            </h2>
            <p className="text-white/80 text-lg leading-relaxed">
              We don't just treat the surface. Feather's Touch integrates time-tested Indian Ayurvedic ingredients into our modern treatments. 
              These natural powerhouses work in harmony with advanced esthetics to deliver healing from within.
            </p>
            <div className="p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
              <h4 className="font-serif text-xl mb-2 text-secondary">Why Ayurveda?</h4>
              <p className="text-sm text-white/90">
                Ayurveda, the science of life, utilizes pure extracts like Neem, Turmeric, and Sandalwood to balance energies and purify the body without harsh chemicals.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            {REMEDIES.map((remedy) => (
              <div 
                key={remedy.id} 
                className="group bg-white/5 hover:bg-white/10 transition-colors rounded-xl p-4 flex gap-6 items-center border border-white/5 hover:border-secondary/50"
              >
                <div className="w-20 h-20 shrink-0 rounded-full overflow-hidden border-2 border-secondary/30">
                  <img src={remedy.imageUrl} alt={remedy.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-bold flex items-center gap-2">
                    {remedy.name}
                    <span className="text-xs font-sans font-normal opacity-60 bg-white/10 px-2 py-0.5 rounded-full">
                      {remedy.sanskritName}
                    </span>
                  </h3>
                  <p className="text-sm text-white/70 mt-1">{remedy.description}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
