import React from 'react';
import { Star, Clock, ShieldCheck, Trophy } from 'lucide-react';

const TrustBar: React.FC = () => {
  const stats = [
    { icon: <Star className="w-6 h-6 text-brand-500" />, value: "5.0", label: "דירוג מצוינות (Google)" },
    { icon: <Clock className="w-6 h-6 text-brand-500" />, value: "10+", label: "שנות ניסיון בשטח" },
    { icon: <ShieldCheck className="w-6 h-6 text-brand-500" />, value: "5", label: "שנות אחריות (מלאה)" },
    { icon: <Trophy className="w-6 h-6 text-brand-500" />, value: "500+", label: "פרויקטים יוקרתיים" },
  ];

  return (
    <section className="relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl">
      <div className="bg-white rounded-3xl shadow-apple p-8 border border-white/50">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x md:divide-x-reverse divide-gray-100">
          {stats.map((stat, index) => (
            <div key={index} className="flex flex-col items-center text-center p-2 group hover:-translate-y-1 transition-transform duration-300">
              <div className="mb-3 bg-brand-50 p-3 rounded-2xl group-hover:bg-brand-100 transition-colors">{stat.icon}</div>
              <div className="text-3xl font-black text-[#1D1D1F] tracking-tight">{stat.value}</div>
              <div className="text-sm text-gray-500 font-light mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;