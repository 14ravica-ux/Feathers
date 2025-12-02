import React from 'react';
import { Star, GraduationCap, Sparkles, MapPin, Heart, Leaf } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        
        {/* Intro Block */}
        <div className="flex flex-col lg:flex-row gap-16 items-center mb-20">
          <div className="lg:w-1/2 relative group">
             {/* Frame effect */}
             <div className="absolute inset-0 border-2 border-secondary translate-x-4 translate-y-4 rounded-xl transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
             <img 
              src="https://images.unsplash.com/photo-1620331311520-246422fd82f9?q=80&w=2069&auto=format&fit=crop" 
              alt="Luxury Salon Interior" 
              className="relative w-full h-[500px] object-cover rounded-xl shadow-2xl"
            />
            <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur p-6 rounded-lg shadow-lg border-l-4 border-secondary max-w-xs">
              <p className="font-script text-3xl text-primary mb-1">Monali Patel</p>
              <p className="text-xs uppercase tracking-widest text-gray-500">Owner & Certified Esthetician</p>
            </div>
          </div>

          <div className="lg:w-1/2 space-y-8">
            <h2 className="font-serif text-5xl text-primary font-bold">About Feather's Touch</h2>
            
            <p className="text-lg text-gray-600 leading-relaxed font-light">
              <strong className="text-secondary font-medium">Committed to providing a professional, friendly, and welcoming environment</strong> that you will look forward to visiting. 
              We offer an array of services designed to meet the needs of each guest. We focus on quality, not quantity, and strive to give each client the best possible experience.
            </p>

            <div className="bg-lilac/30 p-8 rounded-2xl border border-secondary/10">
              <h3 className="font-serif text-2xl text-primary mb-4">The Beauty Vision for Every Client</h3>
              <p className="text-gray-600 italic">
                "At Feather's Touch, we go above and beyond to make sure each and every one of our clients feels appreciated. 
                We are dedicated to maintaining a salon that is clean, professional, and friendly yet casual enough for all of our guests to feel at ease."
              </p>
            </div>

            <div className="flex items-center gap-4">
              <img src="https://picsum.photos/id/64/100/100" alt="Monali Signature" className="w-16 h-16 rounded-full grayscale opacity-80" />
              <div className="font-script text-3xl text-secondary">Monali Patel</div>
            </div>
          </div>
        </div>

        {/* Mission & Philosophy */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <Leaf className="w-10 h-10 text-secondary mx-auto mb-6 opacity-60" />
          <h3 className="font-serif text-4xl text-primary font-bold mb-6">Our Mission & Philosophy</h3>
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            At Feather's Touch Esthetics, we’re not just a salon, we’re a community of passionate artists dedicated to delivering exceptional beauty experiences that go beyond expectations. 
            We provide every guest with outstanding service, artistry, and innovation in a welcoming and inspiring environment that lifts the spirit. 
          </p>
          <p className="text-lg text-gray-600 leading-relaxed">
            We believe beauty is both art and science. By incorporating advanced technologies into our services, we ensure precision, efficiency, and extraordinary results for every guest. 
            Our unwavering passion for beauty, education, and teamwork fuels everything we do.
          </p>
        </div>

        {/* Stats / Highlights Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
           {[
             { icon: <Sparkles />, title: "90+ Services", desc: "Beauty services to make you feel your best." },
             { icon: <Star />, title: "Highly Rated", desc: "Consistently 5-star rated by our lovely clients." },
             { icon: <GraduationCap />, title: "Education", desc: "Continuously training to offer the highest tier." },
             { icon: <Heart />, title: "Friendly Team", desc: "Always here to help with any questions." },
             { icon: <MapPin />, title: "Regina, SK", desc: "Centrally located for your convenience." },
           ].map((item, i) => (
             <div key={i} className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
               <div className="text-secondary mb-3 w-10 h-10 flex items-center justify-center bg-lilac rounded-full">
                 {React.cloneElement(item.icon as React.ReactElement<any>, { size: 20 })}
               </div>
               <h4 className="font-serif font-bold text-primary mb-2">{item.title}</h4>
               <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
             </div>
           ))}
        </div>

      </div>
    </section>
  );
};