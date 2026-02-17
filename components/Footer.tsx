import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-400 py-8 border-t border-gray-800">
      <div className="container mx-auto px-4 text-center">
        <p className="mb-4 font-bold text-white text-lg">ג'ריקו אספינוזה</p>
        <p className="text-sm">
          &copy; {new Date().getFullYear()} כל הזכויות שמורות. התקנת פרקטים ודקים במרכז.
        </p>
        <div className="flex justify-center gap-4 mt-4 text-xs">
          <a href="#" className="hover:text-white transition">תנאי שימוש</a>
          <span className="text-gray-700">|</span>
          <a href="#" className="hover:text-white transition">מדיניות פרטיות</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;