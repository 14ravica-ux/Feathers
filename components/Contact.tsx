import React, { useState } from 'react';
import { Button } from './Button';
import { Phone, Mail, MapPin, Calendar, Check, ArrowRight, ArrowLeft, Clock } from 'lucide-react';
import { CONTACT_INFO, SERVICES } from '../constants';

type BookingStep = 1 | 2 | 3 | 4;

interface BookingState {
  service: string;
  date: string;
  time: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  notes: string;
}

const INITIAL_BOOKING_STATE: BookingState = {
  service: '',
  date: '',
  time: '',
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  notes: ''
};

const MOCK_TIME_SLOTS = [
  "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM"
];

export const Contact: React.FC = () => {
  const [step, setStep] = useState<BookingStep>(1);
  const [booking, setBooking] = useState<BookingState>(INITIAL_BOOKING_STATE);

  const updateBooking = (field: keyof BookingState, value: string) => {
    setBooking(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step === 1 && !booking.service) return;
    if (step === 2 && (!booking.date || !booking.time)) return;
    if (step === 3 && (!booking.firstName || !booking.email || !booking.phone)) return;
    
    setStep(prev => Math.min(prev + 1, 4) as BookingStep);
  };

  const handleBack = () => {
    setStep(prev => Math.max(prev - 1, 1) as BookingStep);
  };

  const renderStepIndicator = () => (
    <div className="flex justify-between items-center mb-8 px-4">
      {[1, 2, 3].map((s) => (
        <div key={s} className="flex flex-col items-center">
          <div 
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
              step >= s ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'
            }`}
          >
            {s < step ? <Check size={16} /> : s}
          </div>
          <span className="text-xs mt-1 text-gray-500 font-medium">
            {s === 1 ? 'Service' : s === 2 ? 'Time' : 'Details'}
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl text-primary font-bold mb-4">Book Your Appointment</h2>
          <p className="text-gray-600 max-w-xl mx-auto">
            Ready to experience the gentle touch? Schedule your consultation or treatment online.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          
          {/* Contact Info (Left Column) */}
          <div className="lg:col-span-1 space-y-8">
            <div className="p-8 bg-background rounded-2xl border border-gray-100 h-full">
              <h3 className="font-serif text-2xl text-primary font-bold mb-6">Get in Touch</h3>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-secondary shadow-sm">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <a href={`tel:${CONTACT_INFO.phone}`} className="font-medium text-lg text-text hover:text-secondary transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-secondary shadow-sm">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <a href={`mailto:${CONTACT_INFO.email}`} className="font-medium text-lg text-text hover:text-secondary transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white rounded-full text-secondary shadow-sm">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm text-gray-500 mb-1">Location</p>
                    <p className="font-medium text-lg text-text">
                      {CONTACT_INFO.address}
                    </p>
                  </div>
                </div>
              </div>

               <div className="mt-8 pt-8 border-t border-primary/10">
                 <p className="text-sm text-gray-500 italic">
                   "We recommend booking at least 3 days in advance to secure your preferred time slot."
                 </p>
               </div>
            </div>
          </div>

          {/* Booking Widget (Right Column) */}
          <div className="lg:col-span-2">
            <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg border border-gray-50 min-h-[500px] flex flex-col">
              
              {step < 4 && renderStepIndicator()}

              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div className="flex-grow animate-fadeIn">
                  <h3 className="text-xl font-serif font-bold text-primary mb-6">Select a Service</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    {SERVICES.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => {
                          updateBooking('service', service.title);
                          setTimeout(handleNext, 200);
                        }}
                        className={`p-4 rounded-xl border text-left transition-all hover:shadow-md group ${
                          booking.service === service.title 
                            ? 'border-secondary bg-secondary/5 ring-1 ring-secondary' 
                            : 'border-gray-200 hover:border-secondary/50'
                        }`}
                      >
                        <span className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">
                          {service.category}
                        </span>
                        <div className="font-bold text-text group-hover:text-primary transition-colors">
                          {service.title}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Date & Time */}
              {step === 2 && (
                <div className="flex-grow animate-fadeIn">
                  <h3 className="text-xl font-serif font-bold text-primary mb-6">Select Date & Time</h3>
                  
                  <div className="grid md:grid-cols-2 gap-8">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Date</label>
                      <input 
                        type="date" 
                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none"
                        value={booking.date}
                        min={new Date().toISOString().split('T')[0]}
                        onChange={(e) => updateBooking('date', e.target.value)}
                      />
                    </div>

                    <div className={`${!booking.date ? 'opacity-50 pointer-events-none' : ''}`}>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Available Slots</label>
                      <div className="grid grid-cols-2 gap-3">
                        {MOCK_TIME_SLOTS.map((time) => (
                          <button
                            key={time}
                            onClick={() => updateBooking('time', time)}
                            className={`px-3 py-2 rounded-lg text-sm font-medium border transition-all ${
                              booking.time === time
                                ? 'bg-secondary text-white border-secondary'
                                : 'bg-white text-gray-600 border-gray-200 hover:border-secondary hover:text-secondary'
                            }`}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 p-4 bg-background rounded-lg border border-gray-100 flex items-center gap-3">
                    <Clock size={20} className="text-secondary" />
                    <p className="text-sm text-gray-600">
                      Selected: <span className="font-bold text-primary">{booking.service}</span>
                      {booking.date && booking.time && (
                        <span> on <span className="font-bold text-primary">{booking.date}</span> at <span className="font-bold text-primary">{booking.time}</span></span>
                      )}
                    </p>
                  </div>
                </div>
              )}

              {/* Step 3: Details */}
              {step === 3 && (
                <div className="flex-grow animate-fadeIn">
                  <h3 className="text-xl font-serif font-bold text-primary mb-6">Your Information</h3>
                  
                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
                      <input 
                        type="text" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none"
                        value={booking.firstName}
                        onChange={(e) => updateBooking('firstName', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                      <input 
                        type="text" 
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none"
                        value={booking.lastName}
                        onChange={(e) => updateBooking('lastName', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
                      <input 
                        type="email" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none"
                        value={booking.email}
                        onChange={(e) => updateBooking('email', e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
                      <input 
                        type="tel" 
                        required
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none"
                        value={booking.phone}
                        onChange={(e) => updateBooking('phone', e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                    <textarea 
                      rows={3} 
                      className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-secondary outline-none"
                      value={booking.notes}
                      onChange={(e) => updateBooking('notes', e.target.value)}
                    ></textarea>
                  </div>
                </div>
              )}

              {/* Step 4: Success */}
              {step === 4 && (
                <div className="flex-grow flex flex-col items-center justify-center text-center animate-fadeIn p-6">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
                    <Check size={40} />
                  </div>
                  <h3 className="text-3xl font-serif font-bold text-primary mb-2">Booking Confirmed!</h3>
                  <p className="text-gray-600 max-w-md mb-8">
                    Thank you, {booking.firstName}. We have secured your spot for <strong>{booking.service}</strong> on <strong>{booking.date}</strong> at <strong>{booking.time}</strong>.
                    <br/><br/>
                    A confirmation email has been sent to {booking.email}.
                  </p>
                  <Button onClick={() => {
                    setStep(1);
                    setBooking(INITIAL_BOOKING_STATE);
                  }}>
                    Book Another Appointment
                  </Button>
                </div>
              )}

              {/* Navigation Buttons */}
              {step < 4 && (
                <div className="mt-8 flex justify-between pt-4 border-t border-gray-100">
                  {step > 1 ? (
                    <Button variant="outline" size="sm" onClick={handleBack} className="flex items-center gap-2">
                      <ArrowLeft size={16} /> Back
                    </Button>
                  ) : (
                    <div></div> 
                  )}
                  
                  <Button 
                    variant="primary" 
                    size="md" 
                    onClick={handleNext}
                    disabled={
                      (step === 1 && !booking.service) ||
                      (step === 2 && (!booking.date || !booking.time)) ||
                      (step === 3 && (!booking.firstName || !booking.email || !booking.phone))
                    }
                    className="flex items-center gap-2"
                  >
                     {step === 3 ? 'Confirm Booking' : 'Next Step'} <ArrowRight size={16} />
                  </Button>
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};