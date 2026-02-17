import React from 'react';
import { ShieldCheck, FileText, Umbrella } from 'lucide-react';

const Guarantee: React.FC = () => {
  return (
    <section className="py-20 bg-gray-900 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-brand-400 font-bold uppercase tracking-widest text-sm">ההתחייבות שלנו</span>
          <h2 className="text-4xl font-black mt-2 text-white">שקט נפשי. באחריות.</h2>
          <p className="mt-4 text-gray-400 max-w-2xl mx-auto">
            חשוב לנו שתצאו מרוצים בלב שלם. לכן בנינו מעטפת ביטחון שתאפשר לכם להזמין אותנו בלי חשש.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-brand-500 transition duration-300">
            <ShieldCheck className="w-10 h-10 text-brand-500 mb-4" />
            <h3 className="text-xl font-bold mb-3">5 שנות אחריות מלאה</h3>
            <p className="text-gray-400">
              יש לכם על מי לסמוך. על כל התקנה תקבלו מאיתנו כתב אחריות ל-5 שנים. אם משהו זז או השתבש – אנחנו מתקנים, נקודה.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-brand-500 transition duration-300">
            <Umbrella className="w-10 h-10 text-brand-500 mb-4" />
            <h3 className="text-xl font-bold mb-3">ביטוח צד ג'</h3>
            <p className="text-gray-400">
              מוגנים מכל פינה: כל עבודה שלנו מבוטחת בביטוח אחריות מקצועית וצד ג'. הבית שלכם (והשכנים) מכוסים.
            </p>
          </div>

          <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-brand-500 transition duration-300">
            <FileText className="w-10 h-10 text-brand-500 mb-4" />
            <h3 className="text-xl font-bold mb-3">הצעת מחיר סופית</h3>
            <p className="text-gray-400">
              לפני שנתחיל תקבלו הצעת מחיר מפורטת. מה שכתוב זה מה שתשלמו. שקל לא יותר. אין אותיות קטנות.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Guarantee;