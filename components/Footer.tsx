import React from 'react';
import { Feather, Instagram, Facebook } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 border-t-4 border-secondary">
      <div className="container mx-auto px-6 text-center md:text-left">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10">
          
          <div className="flex flex-col items-center md:items-start">
            <div className="flex items-center gap-3 mb-2">
               <div className="w-8 h-8 rounded-full bg-lilac flex items-center justify-center border border-white/20">
                 <span className="font-serif text-secondary font-bold">FT</span>
               </div>
               <span className="font-script text-4xl leading-none">
                 Feather's Touch
               </span>
            </div>
            <p className="text-white/60 text-sm tracking-widest uppercase pl-12">
              Esthetics
            </p>
          </div>

          <div className="flex flex-col items-center md:items-end">
             <p className="font-serif italic text-xl mb-4 text-secondary">
              "{CONTACT_INFO.tagline}"
            </p>
            <div className="flex gap-6">
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-all"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-secondary hover:text-white transition-all"><Facebook size={20} /></a>
            </div>
          </div>

        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 text-center text-white/40 text-sm font-light">
          <p>&copy; {new Date().getFullYear()} Feather's Touch Esthetics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};