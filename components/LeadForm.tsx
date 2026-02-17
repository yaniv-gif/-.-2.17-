import React, { useState } from 'react';
import { Phone, Check, Loader2, MessageCircle } from 'lucide-react';

const LeadForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    serviceType: 'התקנת פרקט'
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', phone: '', city: '', serviceType: 'התקנת פרקט' });
    }, 1500);
  };

  return (
    <section id="contact-form" className="py-24 bg-[#1D1D1F]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-w-6xl mx-auto flex flex-col md:flex-row">
          
          {/* Left Side (Context & Proof) */}
          <div className="p-10 md:p-16 md:w-5/12 flex flex-col justify-center bg-[#F5F5F7] border-l border-gray-100">
            <h2 className="text-4xl font-black text-[#1D1D1F] mb-6 tracking-tight">בואו נתחיל.</h2>
            <p className="text-gray-500 font-light mb-10 leading-relaxed text-lg">
              השאירו פרטים ונחזור אליכם לתיאום פגישת מדידה וייעוץ – <strong className="font-bold text-[#1D1D1F]">ללא עלות וללא התחייבות</strong>.
            </p>
            
            <div className="space-y-6 mb-12">
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-green-100 p-1.5 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                <div>
                  <span className="block font-bold text-[#1D1D1F] text-base">הצעת מחיר סופית</span>
                  <span className="text-sm text-gray-500 font-light">ללא הפתעות במעמד התשלום</span>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="mt-1 bg-green-100 p-1.5 rounded-full"><Check className="w-4 h-4 text-green-600" /></div>
                <div>
                  <span className="block font-bold text-[#1D1D1F] text-base">זמינות מיידית</span>
                  <span className="text-sm text-gray-500 font-light">אפשרות לביצוע דחוף</span>
                </div>
              </div>
            </div>

            <div className="mt-auto pt-8 border-t border-gray-200/60">
              <p className="text-sm text-gray-400 mb-4 font-medium">מעדיפים בוואטסאפ?</p>
              <a 
                href="https://wa.me/972543962871?text=היי, אשמח לפרטים"
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full bg-[#25D366]/10 hover:bg-[#25D366]/20 text-[#128C7E] font-bold py-4 px-6 rounded-2xl flex items-center justify-center gap-3 transition-colors border border-[#25D366]/20"
              >
                <MessageCircle className="w-5 h-5" />
                שלחו הודעה מהירה
              </a>
            </div>
          </div>

          {/* Right Side (Form) */}
          <div className="p-10 md:p-16 md:w-7/12 bg-white relative">
            {status === 'success' ? (
              <div className="absolute inset-0 bg-white flex flex-col items-center justify-center text-center p-8 animate-fade-in">
                <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-6">
                  <Check className="w-12 h-12 text-[#25D366]" />
                </div>
                <h3 className="text-3xl font-black text-[#1D1D1F] mb-3">הפרטים התקבלו!</h3>
                <p className="text-gray-500 font-light max-w-xs mx-auto text-lg">תודה רבה. נחזור אליך בהקדם האפשרי לתיאום.</p>
                <button 
                  onClick={() => setStatus('idle')}
                  className="mt-10 text-brand-600 font-bold hover:underline"
                >
                  חזרה לטופס
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label htmlFor="name" className="block text-sm font-bold text-[#1D1D1F] mb-2 group-focus-within:text-brand-600 transition-colors">שם מלא</label>
                    <input 
                      type="text" 
                      id="name" 
                      name="name" 
                      required
                      placeholder="ישראל ישראלי"
                      className="w-full px-5 py-4 rounded-xl bg-[#F5F5F7] border-transparent focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all placeholder-gray-400 font-medium"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="phone" className="block text-sm font-bold text-[#1D1D1F] mb-2 group-focus-within:text-brand-600 transition-colors">טלפון נייד</label>
                    <input 
                      type="tel" 
                      id="phone" 
                      name="phone" 
                      required
                      dir="ltr"
                      placeholder="050-0000000"
                      className="w-full px-5 py-4 rounded-xl bg-[#F5F5F7] border-transparent focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all text-right placeholder-gray-400 font-medium"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="group">
                    <label htmlFor="city" className="block text-sm font-bold text-[#1D1D1F] mb-2 group-focus-within:text-brand-600 transition-colors">עיר מגורים</label>
                    <input 
                      type="text" 
                      id="city" 
                      name="city" 
                      required
                      placeholder="תל אביב"
                      className="w-full px-5 py-4 rounded-xl bg-[#F5F5F7] border-transparent focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all placeholder-gray-400 font-medium"
                      value={formData.city}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="group">
                    <label htmlFor="serviceType" className="block text-sm font-bold text-[#1D1D1F] mb-2 group-focus-within:text-brand-600 transition-colors">נושא הפנייה</label>
                    <select 
                      id="serviceType" 
                      name="serviceType"
                      className="w-full px-5 py-4 rounded-xl bg-[#F5F5F7] border-transparent focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all font-medium appearance-none"
                      value={formData.serviceType}
                      onChange={handleChange}
                    >
                      <option value="התקנת פרקט">התקנת פרקט / פישבון</option>
                      <option value="דק לגינה או מרפסת">חידוש או בניית דק</option>
                      <option value="שטיח מקיר לקיר">מתיחת שטיחים (Power Stretcher)</option>
                      <option value="תיקון/חידוש">תיקון נזקי מים / חידוש</option>
                    </select>
                  </div>
                </div>
                
                <button 
                  type="submit" 
                  disabled={status === 'submitting'}
                  className="w-full bg-[#1D1D1F] hover:bg-black text-white text-lg font-bold py-5 rounded-2xl shadow-lg hover:shadow-xl transform transition-all duration-300 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3 mt-4"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      מעבד נתונים...
                    </>
                  ) : (
                    'קבלת הצעת מחיר ›'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeadForm;