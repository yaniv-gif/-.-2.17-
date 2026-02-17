import React from 'react';
import { BadgeCheck, Banknote, Timer, Sparkles } from 'lucide-react';

const ProblemSolution: React.FC = () => {
  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Pain Section */}
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-4xl font-black text-[#1D1D1F] mb-6 tracking-tight">
            שיפוץ רצפה. <span className="text-gray-400">בלי הבלגן.</span>
          </h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            אנחנו מכירים את החשש: לכלוך, חריגות בתקציב וגימור בינוני. בסטנדרט שלנו, זה פשוט לא קורה.
          </p>
        </div>

        {/* Solution Section */}
        <div className="bg-white rounded-[2rem] p-10 md:p-16 shadow-apple border border-white/60">
          <div className="text-center mb-16">
            <span className="bg-brand-100/50 text-brand-800 px-4 py-1.5 rounded-full text-sm font-bold tracking-wide">למה דווקא אנחנו?</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#1D1D1F] mt-6 tracking-tight">סטנדרט של אמינות.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {/* Feature 1 */}
            <div className="bg-[#F5F5F7] rounded-3xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
                <Banknote className="w-7 h-7 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1D1F] mb-3">מחיר פיקס (Fixed Price)</h3>
              <p className="text-gray-500 font-light">
                הצעת המחיר שלנו היא סופית. אין הפתעות, אין "תוספות" ואין אותיות קטנות.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#F5F5F7] rounded-3xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6">
                <Timer className="w-7 h-7 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1D1F] mb-3">דיוק בזמנים</h3>
              <p className="text-gray-500 font-light">
                אנחנו מכבדים את הזמן שלכם. מתחילים בדיוק מתי שקבענו ומסיימים בזמן המובטח.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#F5F5F7] rounded-3xl p-8 hover:bg-white hover:shadow-lg transition-all duration-300">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center mb-6">
                <Sparkles className="w-7 h-7 text-purple-600" />
              </div>
              <h3 className="text-xl font-bold text-[#1D1D1F] mb-3">עבודה סטרילית</h3>
              <p className="text-gray-500 font-light">
                שואבי אבק תעשייתיים וכיסוי רהיטים. משאירים את הבית נקי יותר ממה שקיבלנו אותו.
              </p>
            </div>
          </div>

          {/* Social Proof Mini-badge */}
          <div className="mt-12 flex justify-center">
             <div className="inline-flex items-center gap-2 bg-green-50/80 px-6 py-3 rounded-full border border-green-100">
                <BadgeCheck className="text-[#25D366] w-5 h-5" />
                <span className="text-green-800 font-bold text-sm tracking-wide">100% שביעות רצון לקוחות</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProblemSolution;