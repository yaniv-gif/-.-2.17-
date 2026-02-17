import React from 'react';
import { MessageCircle, Ruler, ShieldCheck, Sparkles } from 'lucide-react';

const Process: React.FC = () => {
  const steps = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: "שיחת ייעוץ קצרה",
      desc: "שולחים הודעה או מתקשרים. מבינים מה אתם צריכים ומקבלים סדר גודל של מחיר."
    },
    {
      icon: <Ruler className="w-6 h-6" />,
      title: "מדידה ומחיר סופי",
      desc: "מגיעים אליכם למדוד. בסוף הפגישה תקבלו הצעת מחיר סגורה. מה שסוכם זה מה שתשלמו."
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: "התקנה נקייה",
      desc: "עובדים עם ציוד שואב אבק מתקדם. שומרים על הריהוט והקירות שלכם."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "תעודת אחריות",
      desc: "בסיום העבודה עוברים יחד לוודא שהכל מושלם, ומקבלים תעודת אחריות ל-5 שנים."
    }
  ];

  return (
    <section className="py-24 bg-gray-50 border-y border-gray-100">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900">תהליך עבודה מסודר</h2>
          <p className="mt-4 text-xl text-gray-500 font-light">בלי אלתורים ובלי "יהיה בסדר".</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative flex flex-col items-center text-center group">
              
              {/* Step Number Background */}
              <div className="absolute top-0 right-1/2 translate-x-1/2 -mt-4 text-9xl font-black text-gray-100/50 select-none z-0">
                {index + 1}
              </div>

              <div className="relative z-10">
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md border border-gray-100 flex items-center justify-center text-brand-500 mb-6 mx-auto transform group-hover:scale-110 transition duration-300">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed px-4">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;