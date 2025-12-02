import React, { useState } from 'react';
import { SERVICES, CONTACT_INFO } from '../constants';
import { ServiceCategory } from '../types';
import { Check, Star, Eye, Scissors, Sparkles, Zap, Palette, Feather, Phone } from 'lucide-react';
import { Button } from './Button';

const CATEGORIES: { id: ServiceCategory; label: string; icon: React.ReactNode; desc: string }[] = [
  { 
    id: 'Skin', 
    label: 'Facial Treatments', 
    icon: <Sparkles size={24} />, 
    desc: 'Hydrating, Repairing & Anti-Aging' 
  },
  { 
    id: 'Brows & Lashes', 
    label: 'Brows & Lashes', 
    icon: <Eye size={24} />, 
    desc: 'Microblading, Lifts & Tinting' 
  },
  { 
    id: 'Waxing', 
    label: 'Face & Body Waxing', 
    icon: <Feather size={24} />, 
    desc: 'Smooth silky skin' 
  },
  { 
    id: 'Hair', 
    label: 'Hair & Scalp', 
    icon: <Scissors size={24} />, 
    desc: 'Detox, Cuts & Coloring' 
  },
  { 
    id: 'Makeup', 
    label: 'Makeup & Styling', 
    icon: <Palette size={24} />, 
    desc: 'Bridal & Formal Styling' 
  },
  { 
    id: 'Laser', 
    label: 'Laser Services', 
    icon: <Zap size={24} />, 
    desc: 'Permanent Hair Reduction' 
  },
];

export const Services: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ServiceCategory>('Skin');

  const filteredServices = SERVICES.filter(s => s.category === activeTab);
  const activeCategoryInfo = CATEGORIES.find(c => c.id === activeTab);

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="container mx-auto px-6">
        
        {/* Main Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block border-b-2 border-secondary pb-1 mb-4">
             <span className="font-script text-3xl text-secondary">Service Menu</span>
          </div>
          <h2 className="font-serif text-5xl text-primary font-bold mb-6">
            Curated Beauty Services
          </h2>
          <p className="text-gray-600 text-lg leading-relaxed font-light">
            We offer a large range of relaxing beauty spa services that pair well with our hair services to make you leave feeling beautiful. 
            Our highly trained and certified estheticians provide a tranquil environment to make you feel at ease.
          </p>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`flex flex-col items-center text-center p-5 rounded-sm transition-all duration-300 border-b-4 ${
                activeTab === cat.id 
                  ? 'bg-lilac border-secondary shadow-lg -translate-y-2' 
                  : 'bg-background border-transparent hover:bg-lilac/30 hover:border-secondary/30'
              }`}
            >
              <div className={`mb-3 p-3 rounded-full ${activeTab === cat.id ? 'bg-white text-secondary shadow-sm' : 'text-gray-400'}`}>
                {cat.icon}
              </div>
              <h3 className={`font-serif font-bold text-sm mb-1 ${activeTab === cat.id ? 'text-primary' : 'text-gray-500'}`}>
                {cat.label}
              </h3>
            </button>
          ))}
        </div>

        {/* Active Section Content */}
        <div className="animate-fadeIn">
          <div className="flex flex-col lg:flex-row gap-12 mb-12">
            
            {/* Left Content: Description & Header */}
            <div className="lg:w-1/2 space-y-6">
              <h3 className="font-serif text-4xl text-primary font-bold decoration-secondary underline decoration-2 underline-offset-8">
                {activeCategoryInfo?.label}
              </h3>
              <p className="text-gray-600 text-lg leading-relaxed">
                {activeTab === 'Brows & Lashes' && "Microblading, eyelash extensions, and eyebrow tinting are popular beauty treatments that can instantly give you a more polished look."}
                {activeTab === 'Waxing' && "Our gentle and experienced estheticians will provide you with a relaxing waxing experience, leaving your skin silky-smooth."}
                {activeTab === 'Skin' && "Rejuvenating and refreshing facial treatments that hydrate and repair your skin! Perfect for improving complexion and achieving radiant, healthy skin."}
                {activeTab === 'Hair' && "From our signature Ayurvedic Scalp Detox to precision cuts and colors, we ensure your hair looks as healthy as it feels."}
                {activeTab === 'Makeup' && "Perfect makeup, hair, and tan for any occasion. We’re here to make you feel your best for weddings, proms, or special events."}
                {activeTab === 'Laser' && "State-of-the-art laser technology for permanent hair reduction and skin rejuvenation. Safe, effective, and long-lasting."}
              </p>
              
              {/* USP Highlights based on category */}
              <div className="space-y-4 pt-6">
                {activeTab === 'Brows & Lashes' && (
                  <>
                    <div className="flex items-start gap-4 p-4 bg-lilac/30 rounded-lg">
                      <Check className="text-secondary shrink-0 mt-1" />
                      <div>
                        <strong className="text-primary font-serif text-lg">Microblading Certified</strong>
                        <p className="text-sm text-gray-600">Semi-permanent tattooing for fuller brows.</p>
                      </div>
                    </div>
                  </>
                )}
                 {activeTab === 'Skin' && (
                  <>
                    <div className="flex flex-wrap gap-2">
                       {['Hydrating', 'Repairing', 'Anti-Aging', 'Brightening', 'Microdermabrasion', 'Healing'].map(tag => (
                         <span key={tag} className="bg-white border border-secondary/20 text-secondary px-4 py-1.5 rounded-full text-sm font-medium">{tag}</span>
                       ))}
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Right Content: Feature Image */}
            <div className="lg:w-1/2">
               <div className="relative h-[400px] rounded-sm overflow-hidden shadow-2xl border-4 border-white">
                  {/* Modern High Quality Salon Images */}
                  <img 
                    src={
                      activeTab === 'Skin' ? 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?q=80&w=2070&auto=format&fit=crop' :
                      activeTab === 'Brows & Lashes' ? 'https://images.unsplash.com/photo-1588510883734-333a1e9238cb?q=80&w=2070&auto=format&fit=crop' :
                      activeTab === 'Waxing' ? 'https://images.unsplash.com/photo-1620331317312-74b88bf40907?q=80&w=2069&auto=format&fit=crop' :
                      activeTab === 'Makeup' ? 'https://images.unsplash.com/photo-1487412947132-26c244971044?q=80&w=2073&auto=format&fit=crop' :
                      activeTab === 'Hair' ? 'https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=2069&auto=format&fit=crop' :
                      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop' // Laser/Default
                    }
                    alt={activeCategoryInfo?.label}
                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur px-6 py-2 rounded-full shadow-lg">
                    <span className="text-primary font-script text-2xl">
                      Feather's Touch
                    </span>
                  </div>
               </div>
            </div>
          </div>

          {/* Menu List */}
          <div className="bg-background rounded-sm shadow-sm border-t-2 border-secondary overflow-hidden">
            <div className="p-8 bg-white border-b border-gray-100 flex justify-between items-center">
              <h4 className="font-serif text-2xl font-bold text-primary flex items-center gap-3">
                {activeCategoryInfo?.icon}
                {activeCategoryInfo?.label} Menu
              </h4>
              <div className="h-px flex-grow bg-gray-100 mx-6"></div>
            </div>
            
            <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:gap-px bg-gray-100">
              {filteredServices.map((service) => (
                <div key={service.id} className="p-8 bg-white hover:bg-lilac/10 transition-colors group">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h5 className="font-serif font-bold text-xl text-primary group-hover:text-secondary transition-colors">
                      {service.title}
                    </h5>
                    {service.price && (
                      <span className="font-sans text-sm font-semibold text-gray-500 whitespace-nowrap">
                        {service.price}
                      </span>
                    )}
                  </div>
                  
                  {service.traditionalIngredient && (
                     <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2 flex items-center gap-1">
                       <Star size={10} fill="currentColor" />
                       With {service.traditionalIngredient}
                     </p>
                  )}

                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>

                  {service.benefits && service.benefits.length > 0 && (
                     <div className="flex flex-wrap gap-2 text-xs text-gray-400">
                        {service.benefits.map((b, i) => (
                          <span key={i} className="bg-gray-50 px-2 py-1 rounded-sm border border-gray-100">
                             {b}
                          </span>
                        ))}
                     </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="mt-20 text-center bg-lilac/30 rounded-3xl p-12 border border-secondary/10">
           <h3 className="font-serif text-3xl text-primary font-bold mb-4">
             Need Help Choosing?
           </h3>
           <p className="text-gray-600 mb-8 max-w-2xl mx-auto text-lg">
             Our specialists are available to answer any questions you may have about selecting a service.
           </p>
           <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
             <Button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg"
             >
               Book Appointment
             </Button>
             <a href={`tel:${CONTACT_INFO.phone}`} className="flex items-center gap-2 text-primary font-bold hover:text-secondary transition-colors font-serif text-xl">
               <Phone size={24} />
               {CONTACT_INFO.phone}
             </a>
           </div>
        </div>

      </div>
    </section>
  );
};