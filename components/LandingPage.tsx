import React from 'react';
import { Language } from '../App';
import PricingCard from './PricingCard';

interface LandingPageProps {
  onLogin: () => void;
  language: Language;
  toggleLanguage: () => void;
}

const translations = {
    en: {
        title: "Welcome to Amwali",
        subtitle: "Your smart personal finance assistant. Track expenses, get insights, and take control of your money.",
        login: "Login / Sign Up",
        featuresTitle: "Features",
        feature1: "Track expenses effortlessly",
        feature2: "AI-powered financial advice",
        feature3: "Visualize your spending",
        pricingTitle: "Pricing",
        footerText: "© 2024 Amwali. All rights reserved.",
        language: "العربية"
    },
    ar: {
        title: "أهلاً بك في أموالي",
        subtitle: "مساعدك المالي الشخصي الذكي. تتبع مصاريفك، احصل على رؤى، وتحكم في أموالك.",
        login: "تسجيل الدخول / اشتراك",
        featuresTitle: "المميزات",
        feature1: "تتبع المصاريف بكل سهولة",
        feature2: "نصائح مالية مدعومة بالذكاء الاصطناعي",
        feature3: "تصور إنفاقك",
        pricingTitle: "الأسعار",
        footerText: "© 2024 أموالي. جميع الحقوق محفوظة.",
        language: "English"
    }
};

const LandingPage: React.FC<LandingPageProps> = ({ onLogin, language, toggleLanguage }) => {
    const t = translations[language];

    return (
        <div className="flex flex-col min-h-screen">
            <header className="p-4 flex justify-between items-center">
                <h1 className="text-2xl font-bold text-blue-600">Amwali</h1>
                <div className="flex items-center space-x-4 rtl:space-x-reverse">
                    <button onClick={toggleLanguage} className="text-slate-600 hover:text-blue-600">
                        {t.language}
                    </button>
                    <button onClick={onLogin} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                        {t.login}
                    </button>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 py-8 text-center">
                <section className="py-16">
                    <h1 className="text-5xl font-extrabold text-slate-800 mb-4">{t.title}</h1>
                    <p className="text-xl text-slate-600 max-w-2xl mx-auto">{t.subtitle}</p>
                </section>

                <section id="features" className="py-16 bg-white rounded-xl shadow-md">
                    <h2 className="text-3xl font-bold text-slate-800 mb-8">{t.featuresTitle}</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">{t.feature1}</h3>
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">{t.feature2}</h3>
                        </div>
                        <div className="p-4">
                            <h3 className="text-xl font-semibold mb-2">{t.feature3}</h3>
                        </div>
                    </div>
                </section>

                <section id="pricing" className="py-16">
                    <h2 className="text-3xl font-bold text-slate-800 mb-8">{t.pricingTitle}</h2>
                    <div className="flex flex-col md:flex-row justify-center gap-8">
                        <PricingCard 
                            plan={language === 'en' ? "Basic" : "الأساسية"}
                            price={language === 'en' ? "Free" : "مجاني"}
                            features={language === 'en' ? ["Expense tracking", "Basic reports"] : ["تتبع المصاريف", "تقارير أساسية"]}
                            language={language}
                        />
                        <PricingCard 
                            plan={language === 'en' ? "Pro" : "الاحترافية"}
                            price={language === 'en' ? "$9/mo" : "٩ دولار/شهر"}
                            features={language === 'en' ? ["All basic features", "AI financial advice", "Advanced reports"] : ["كل مميزات الأساسية", "نصائح مالية بالذكاء الاصطناعي", "تقارير متقدمة"]}
                            isFeatured={true}
                            language={language}
                        />
                    </div>
                </section>
            </main>

            <footer className="bg-slate-100 text-center p-4">
                <p className="text-slate-600">{t.footerText}</p>
            </footer>
        </div>
    );
};

export default LandingPage;