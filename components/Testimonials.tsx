import React from 'react';
import { Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-[#FDF9F8] relative">
       {/* Background decorative element */}
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-5">
         <div className="absolute top-10 right-10 w-96 h-96 bg-primary rounded-full blur-3xl"></div>
         <div className="absolute bottom-10 left-10 w-64 h-64 bg-secondary rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-widest text-sm uppercase">Client Love</span>
          <h2 className="font-serif text-4xl text-primary font-bold mt-2">Stories of Transformation</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 border-t-4 border-secondary relative group"
            >
              <Quote 
                size={40} 
                className="absolute top-6 right-6 text-primary/10 group-hover:text-primary/20 transition-colors" 
              />
              
              <div className="flex gap-1 mb-4 text-secondary">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>

              <p className="text-gray-600 italic mb-6 leading-relaxed relative z-10">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-3 pt-6 border-t border-gray-50">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-serif font-bold">
                  {testimonial.clientName.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-primary text-sm">{testimonial.clientName}</h4>
                  <p className="text-xs text-gray-500 uppercase tracking-wide">{testimonial.service}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};