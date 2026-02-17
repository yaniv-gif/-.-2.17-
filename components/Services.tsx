import React from 'react';
import { ArrowLeft } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "פרקטים ופישבון (התקנה אומנותית)",
      description: "התמחות בהתקנת פרקט עץ ופישבון (Fishbone) בדייקנות מילימטרית. כולל פילוס תשתית והתקנת פנלים פולימריים לגימור נקי.",
      image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "חידוש דקים (איפאה/אורן)",
      description: "החזרת הצבע והחיוניות לדק. ליטוש מקצועי, שימון בשמן איכותי, והחלפת לוחות רקובים. טיפול מקיף לדק איפאה, אורן וסינטטי.",
      image: "https://images.unsplash.com/photo-1499578124509-1611b77778c8?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "מתיחת שטיחים (ללא גלים)",
      description: "שימוש בקיקר (Kicker) ו-Power Stretcher למתיחה אמריקאית מושלמת. ביטול גלים, קימוטים וסכנות מעידה בשטיחים מקיר לקיר.",
      image: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?q=80&w=800&auto=format&fit=crop"
    },
    {
      title: "תיקון פרקט שהתנפח",
      description: "טיפול בנזקי מים ופרקט שהתנפח. פירוק מקומי, ייבוש תשתית והחלפת לוחות פגומים בלבד (חוסך החלפת כל הרצפה).",
      image: "https://images.unsplash.com/photo-1581850518616-bcb8077a2536?q=80&w=800&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 bg-[#F5F5F7]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-black text-[#1D1D1F] mb-6 tracking-tight">מומחיות. בלי פשרות.</h2>
          <p className="text-xl text-gray-500 font-light leading-relaxed">
            פתרונות חיפוי וריצוף מתקדמים בסטנדרט ביצוע בינלאומי.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="group bg-white rounded-3xl overflow-hidden shadow-apple hover:shadow-apple-hover hover:scale-105 transition-all duration-300 cursor-pointer border border-white/50">
              <div className="h-64 overflow-hidden relative">
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className="w-full h-full object-cover transition duration-700 group-hover:scale-110 group-hover:brightness-110"
                />
              </div>
              
              <div className="p-8">
                <h3 className="text-xl font-bold text-[#1D1D1F] mb-3 leading-tight min-h-[56px]">{service.title}</h3>
                <p className="text-gray-500 font-light leading-relaxed mb-6 text-sm">
                  {service.description}
                </p>
                
                <a 
                  href={`https://wa.me/972543962871?text=היי, אשמח לפרטים על ${service.title}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-[#25D366] font-bold text-sm tracking-wide group-hover:text-[#128C7E] transition-colors"
                >
                  לייעוץ אישי <ArrowLeft className="mr-2 w-4 h-4 transition-transform group-hover:-translate-x-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;