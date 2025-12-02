import React from 'react';
import { Button } from './Button';
import { Feather } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-lilac">
      {/* Background Texture/Gradient matching card */}
      <div className="absolute inset-0 z-0 opacity-40">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-b from-white to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3"></div>
      </div>
      
      {/* Decorative Feather Graphic (Abstract) */}
      <div className="absolute right-0 top-1/4 opacity-[0.03] pointer-events-none transform rotate-12 scale-150">
          <Feather size={800} strokeWidth={0.5} />
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center text-center">
        
        {/* Card-like Layout Container */}
        <div className="max-w-4xl mx-auto space-y-8 animate-slideUp">
          
          {/* Top Signature */}
          <div className="space-y-1">
             <h2 className="font-script text-5xl md:text-6xl text-primary/80">
               Monali Patel
             </h2>
             <p className="font-sans text-sm md:text-base tracking-[0.2em] text-white bg-secondary/80 px-4 py-1 inline-block rounded-sm">
               CERTIFIED ESTHETICIAN
             </p>
          </div>

          {/* Spacer */}
          <div className="h-12 md:h-20"></div>

          {/* Service Dividers - Exactly like card */}
          <div className="flex items-center justify-center gap-4 md:gap-8 font-script text-3xl md:text-4xl text-secondary">
             <span>Skin</span>
             <span className="w-px h-8 bg-secondary/40"></span>
             <span>Hair</span>
             <span className="w-px h-8 bg-secondary/40"></span>
             <span>Laser</span>
          </div>

          {/* Main Brand */}
          <h1 className="font-script text-7xl md:text-8xl lg:text-9xl bg-clip-text text-transparent bg-gradient-to-r from-primary via-[#9a5d8c] to-primary drop-shadow-sm pb-2">
            Feather's Touch
          </h1>

          {/* Golden Divider Line */}
          <div className="w-64 md:w-96 h-0.5 mx-auto bg-gradient-to-r from-transparent via-secondary to-transparent"></div>

          {/* Tagline */}
          <p className="font-serif text-xl md:text-2xl text-gray-600 italic">
            Soft as Feather, Bold as You.
          </p>

          <p className="font-sans text-secondary font-semibold tracking-widest text-lg">
            639-997-6442
          </p>

          <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              variant="secondary" 
              size="lg"
              className="min-w-[200px] shadow-secondary/30"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Book Appointment
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="min-w-[200px] border-primary text-primary hover:bg-primary/5"
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Our Services
            </Button>
          </div>
        </div>
      </div>
      
      {/* Bottom Curve */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
        <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none" className="block w-full h-16 md:h-24 fill-background">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};