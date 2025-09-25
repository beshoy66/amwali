import React from 'react';
import { Language } from '../App';

interface PricingCardProps {
  plan: string;
  price: string;
  features: string[];
  isFeatured?: boolean;
  language: Language;
}

const translations = {
    en: {
        button: "Get Started"
    },
    ar: {
        button: "ابدأ الآن"
    }
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, price, features, isFeatured = false, language }) => {
    const t = translations[language];
    const cardClasses = isFeatured
    ? 'border-2 border-blue-500 transform scale-105'
    : 'border border-slate-200';

    return (
        <div className={`bg-white rounded-xl shadow-md p-6 w-full max-w-sm ${cardClasses}`}>
            <h3 className="text-xl font-bold text-slate-800 mb-2">{plan}</h3>
            <p className="text-3xl font-bold text-slate-900 mb-4">{price}</p>
            <ul className="space-y-2 text-slate-600 mb-6">
                {features.map((feature, index) => (
                    <li key={index} className="flex items-center">
                        <svg className="w-5 h-5 text-green-500 mr-2 rtl:ml-2 rtl:mr-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <button className={`w-full py-2 px-4 rounded-md font-semibold ${isFeatured ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}>
                {t.button}
            </button>
        </div>
    );
};

export default PricingCard;