import React from 'react';
import { Check, Phone, ArrowDown } from 'lucide-react';

const Hero: React.FC = () => {
  const scrollToForm = () => {
    const formElement = document.getElementById('contact-form');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative w-full h-[90vh] min-h-[600px] flex items-center justify-center text-white overflow-hidden">
      
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10 mix-blend-multiply"></div> 
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/80 z-10"></div>
        
        {/* Fallback Image / Poster */}
        <img 
          src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop" 
          alt="Jericho Espinoza Flooring"
          className="absolute inset-0 w-full h-full object-cover"
        />
        
        {/* Live Video Background */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=2670&auto=format&fit=crop"
          className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-1000"
          onLoadedData={(e) => e.currentTarget.classList.remove('opacity-0')}
        >
          <source src="https://videos.pexels.com/video-files/7578544/7578544-uhd_2560_1440_30fps.mp4" type="video/mp4" />
        </video>
      </div>

      <div className="relative z-20 container mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Trust Badges - Glassmorphism */}
        <div className="flex items-center gap-3 mb-10 animate-fade-in-up">
          <span className="glass border border-white/10 px-6 py-2 rounded-full text-sm font-medium flex items-center gap-2 text-white shadow-lg backdrop-blur-xl">
            <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_10px_#4ade80]"></span>
            מתקין מומלץ במרכז
          </span>
          <span className="bg-brand-500/90 backdrop-blur-md text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-brand-500/30">
            דירוג 5.0 כוכבים
          </span>
        </div>

        {/* Main Headings - SEO Optimized */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-[1.05] tracking-tight drop-shadow-2xl text-balance">
          ג׳ריקו אספינוזה:<br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-400">
            אומנות הפרקט והשטיחים.
          </span>
        </h1>
        
        <h2 className="text-xl md:text-3xl mb-12 max-w-3xl mx-auto text-gray-200 font-light leading-relaxed drop-shadow-lg">
          התקנת <span className="font-semibold text-white">פישבון (Fishbone)</span>, מתיחה אמריקאית <span className="font-semibold text-white">(Power Stretcher)</span> וחידוש דקים.
          <br className="hidden md:block" />
          עבודה בלבד או פרויקט מלא – בסטנדרט פרימיום.
        </h2>

        {/* CTAs - Vivid Neon Green */}
        <div className="flex flex-col sm:flex-row gap-6 w-full sm:w-auto items-center">
          <a 
            href="https://wa.me/972543962871?text=היי ג'ריקו, אשמח לייעוץ בנוגע לפרקט/שטיחים"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white text-lg font-bold py-4 px-12 rounded-full shadow-neon hover:shadow-[0_6px_25px_rgba(37,211,102,0.6)] transform transition-all duration-300 hover:scale-105 hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <Phone className="w-5 h-5 fill-current" />
            ייעוץ מהיר בוואטסאפ
          </a>
          
          <button 
            onClick={scrollToForm}
            className="w-full sm:w-auto glass border border-white/20 text-white text-lg font-medium py-4 px-10 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2"
          >
            הצעת מחיר מסודרת
            <ArrowDown className="w-4 h-4" />
          </button>
        </div>

        {/* Micro-Trust Text */}
        <div className="mt-10 text-sm text-white/70 flex items-center justify-center gap-8 font-light tracking-wide">
          <span className="flex items-center gap-2"><Check className="w-4 h-4 text-[#25D366]" /> אחריות מלאה על ההתקנה</span>
          <span className="flex items-center gap-2"><Check className="w-4 h-4 text-[#25D366]" /> גימור ברמת אדריכלות</span>
        </div>

      </div>
    </section>
  );
};

export default Hero;