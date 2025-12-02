import React, { useState } from 'react';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';
import { Button } from './Button';
import { getBeautyRecommendation } from '../services/geminiService';
import { AIRecommendation } from '../types';

export const AIConsultant: React.FC = () => {
  const [concern, setConcern] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIRecommendation | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!concern.trim()) return;

    setLoading(true);
    setResult(null);
    try {
      const recommendation = await getBeautyRecommendation(concern);
      setResult(recommendation);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-secondary/20">
          <div className="grid md:grid-cols-2">
            
            <div className="p-10 md:p-14 bg-gradient-to-br from-primary to-[#5e3254] text-white flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-secondary bg-white/10 px-4 py-1.5 rounded-full w-fit mb-6 backdrop-blur-sm">
                <Sparkles size={16} />
                <span className="text-sm font-semibold tracking-wider uppercase">AI Beauty Consultant</span>
              </div>
              <h2 className="font-serif text-4xl font-bold mb-6 leading-tight">
                Discover Your Personalized <br />
                <span className="text-secondary">Skin & Hair Ritual</span>
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Not sure what you need? Ask our AI expert. We blend modern science with ancient wisdom to recommend the perfect routine for you.
              </p>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="concern" className="block text-sm font-medium text-white/90 mb-2">
                    What is your main concern? (e.g., dry skin, acne, hair fall)
                  </label>
                  <input
                    type="text"
                    id="concern"
                    value={concern}
                    onChange={(e) => setConcern(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-secondary focus:bg-white/20 transition-all"
                    placeholder="Type here..."
                    disabled={loading}
                  />
                </div>
                <Button 
                  variant="secondary" 
                  className="w-full justify-between group"
                  disabled={loading}
                >
                  {loading ? (
                    <>Analyzing... <Loader2 className="animate-spin ml-2" size={20}/></>
                  ) : (
                    <>Get Recommendation <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20}/></>
                  )}
                </Button>
              </form>
            </div>

            <div className="p-10 md:p-14 bg-[#FDF9F8] flex items-center justify-center min-h-[400px]">
              {!result && !loading && (
                <div className="text-center text-gray-400">
                  <Sparkles size={48} className="mx-auto mb-4 opacity-20" />
                  <p>Your personalized holistic prescription will appear here.</p>
                </div>
              )}

              {loading && (
                <div className="text-center">
                  <Loader2 size={48} className="animate-spin text-secondary mx-auto mb-4" />
                  <p className="text-primary font-serif text-lg animate-pulse">Consulting the ancient texts...</p>
                </div>
              )}

              {result && (
                <div className="w-full space-y-6 animate-fadeIn">
                  <h3 className="font-serif text-2xl text-primary font-bold border-b border-secondary/20 pb-4">
                    Your Personal Plan
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                      <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-1">In-Salon Treatment</span>
                      <p className="font-medium text-text text-lg">{result.modernTreatment}</p>
                    </div>

                    <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-100">
                      <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-1">At-Home Ayurvedic Remedy</span>
                      <p className="font-medium text-text text-lg">{result.ayurvedicRemedy}</p>
                    </div>

                    <div className="bg-secondary/10 p-5 rounded-xl border border-secondary/20">
                      <span className="text-xs font-bold text-secondary uppercase tracking-widest block mb-1">Lifestyle Tip</span>
                      <p className="font-serif italic text-primary">{result.tip}</p>
                    </div>
                  </div>
                  
                  <div className="text-center pt-4">
                    <p className="text-xs text-gray-500">
                      *AI generated suggestions. Please consult Monali for medical advice.
                    </p>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
