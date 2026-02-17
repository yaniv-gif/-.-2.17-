import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "האם צריך לפנות את כל הבית לפני ההתקנה?",
      answer: "לא חובה בכלל. אנחנו עובדים חדר-חדר, כך שאתם אפילו לא צריכים לעזוב את הבית. בכל שלב אנו סוגרים את האזור שבו עובדים ומשתמשים בשואבי אבק תעשייתיים – כמעט ולא תרגישו אבק באוויר. אפשר בהחלט להמשיך לגור בבית בזמן ההתקנה."
    },
    {
      question: "האם אתם גם מספקים את הפרקט/החומרים?",
      answer: "אנחנו מתמקדים במומחיות שלנו – התקנה מקצועית ברמת גימור גבוהה. את החומר (פרקט, דק או שטיח) תוכלו לרכוש בנפרד לפי טעמכם ותקציבכם. אנחנו נשמח לייעץ ולחבר אתכם לספקים מומלצים שלנו, כדי להבטיח שתקבלו חומר איכותי במחיר מצוין."
    },
    {
      question: "אם חלק מהפרקט נפגע בעתיד, צריך להחליף את כל הרצפה?",
      answer: "ממש לא. אחד היתרונות בעבודה עם מקצוען הוא היכולת לתקן נקודתית. אם, לדוגמה, נוצר נזק בלוחות ספורים – נחליף רק אותם, בלי לפרק את כל הרצפה. במילים אחרות, תמיד נחפש עבורכם את הפתרון החסכוני והיעיל ביותר."
    },
    {
      question: "כמה זמן אורכת עבודה ממוצעת?",
      answer: "כמובן שזה תלוי בהיקף. אבל כדוגמה, התקנת פרקט בדירה סטנדרטית של ~100 מ\"ר אורכת בערך 2-3 ימי עבודה מלאים (כולל גימורים כמו פנלים). אנחנו מתחייבים ללוחות זמנים מסוכמים, ולא עוזבים עד שהתוצאה מושלמת בהתאם לציפיותיכם."
    },
    {
      question: "האם יש אחריות על העבודה שלכם?",
      answer: "בהחלט כן! כל התקנה מגיעה עם 5 שנות אחריות על ההתקנה וההדבקה. המשמעות היא שאם יהיו תקלות כתוצאה מהעבודה שלנו – אנחנו נטפל בהן ללא עלות. מעבר לכך, יש לנו ביטוח צד ג' שמכסה נזקים בלתי צפויים."
    }
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black text-gray-900">שאלות נפוצות</h2>
          <p className="text-gray-600 mt-2">מה עוד תרצו לדעת?</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition">
              <button
                className="w-full flex items-center justify-between p-5 text-right focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-bold text-gray-900 text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-brand-600" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>
              
              <div 
                className={`px-5 text-gray-600 leading-relaxed transition-all duration-300 ease-in-out ${
                  openIndex === index ? 'max-h-96 pb-5 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                {faq.answer}
              </div>
            </div>
          ))}
        </div>

        {/* Final CTA below FAQ */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">גם לכם מגיע ריצוף חדש בראש שקט.</h3>
          <p className="text-gray-600 mb-6">דברו איתנו ותקבלו הצעת מחיר מפורטת תוך יום, ללא עלות וללא התחייבות.</p>
          <button 
             onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
             className="bg-brand-600 hover:bg-brand-700 text-white font-bold py-3 px-8 rounded-full shadow-lg transition transform hover:scale-105"
          >
            🚀 לקבלת הצעת מחיר עכשיו
          </button>
        </div>
      </div>
    </section>
  );
};

export default FAQ;