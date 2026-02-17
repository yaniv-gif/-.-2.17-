import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <a
      href="https://wa.me/972543962871?text=היי ג'ריקו, שאלה קצרה לגבי העבודה"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 left-6 z-50 flex items-center gap-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-6 py-4 rounded-full shadow-neon hover:shadow-[0_6px_25px_rgba(37,211,102,0.6)] transition-all duration-500 transform hover:scale-105 backdrop-blur-sm ${
        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0'
      }`}
    >
      <MessageCircle className="w-6 h-6 fill-current" />
      <div className="flex flex-col items-start">
        <span className="font-bold text-sm leading-none">דברו עם ג'ריקו</span>
        <span className="text-[11px] font-light opacity-90 leading-none mt-1">זמין בוואטסאפ</span>
      </div>
    </a>
  );
};

export default StickyCTA;