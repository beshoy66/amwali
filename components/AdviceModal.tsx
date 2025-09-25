import React, { useState, useEffect } from 'react';
// FIX: Use GoogleGenAI from @google/genai for API calls.
import { GoogleGenAI } from "@google/genai";
import type { Language } from '../App';
import type { Expense } from './Dashboard';

interface AdviceModalProps {
  isOpen: boolean;
  onClose: () => void;
  expenses: Expense[];
  language: Language;
}

const translations = {
    en: {
        title: "Your Financial Advice",
        loading: "Generating personalized advice...",
        error: "Sorry, we couldn't generate advice right now. Please try again later.",
        close: "Close",
        noExpenses: "Add some expenses to get personalized advice!",
    },
    ar: {
        title: "نصيحتك المالية",
        loading: "جاري إنشاء نصيحة مخصصة...",
        error: "عذراً، لم نتمكن من إنشاء النصيحة الآن. يرجى المحاولة مرة أخرى لاحقاً.",
        close: "إغلاق",
        noExpenses: "أضف بعض المصاريف للحصول على نصيحة مخصصة!",
    }
};

export const AdviceModal: React.FC<AdviceModalProps> = ({ isOpen, onClose, expenses, language }) => {
    const t = translations[language];
    const [advice, setAdvice] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        if (expenses.length === 0) {
            setAdvice(t.noExpenses);
            setIsLoading(false);
            setError('');
            return;
        }

        const fetchAIAdvice = async () => {
            setIsLoading(true);
            setError('');
            setAdvice('');
            
            try {
                if (!process.env.API_KEY) {
                    console.error("API_KEY environment variable not set.");
                    setError(t.error);
                    setIsLoading(false);
                    return;
                }
                // FIX: Correctly initialize GoogleGenAI client as per guidelines.
                const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
                
                // FIX: Construct a clear and effective prompt for financial advice.
                const prompt = `You are a friendly financial assistant. Based on the following recent expenses, provide personalized financial advice in a friendly and encouraging tone. The user's language is '${language === 'ar' ? 'Arabic' : 'English'}'. The expenses are (in JSON format): ${JSON.stringify(expenses)}. Keep the advice concise, actionable, and under 100 words. Respond in the user's language.`;

                // FIX: Use ai.models.generateContent with the recommended 'gemini-2.5-flash' model.
                const response = await ai.models.generateContent({
                    model: 'gemini-2.5-flash',
                    contents: prompt
                });

                // FIX: Directly access the 'text' property from the response for the generated content.
                const adviceText = response.text;
                
                if (adviceText) {
                    setAdvice(adviceText);
                } else {
                    setError(t.error);
                }
            } catch (e) {
                console.error("Error fetching AI advice:", e);
                setError(t.error);
            } finally {
                setIsLoading(false);
            }
        };

        fetchAIAdvice();
    }, [isOpen, expenses, language, t]);


    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-lg m-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-slate-800">{t.title}</h2>
                    <button onClick={onClose} className="text-slate-500 hover:text-slate-800 text-2xl leading-none">&times;</button>
                </div>
                
                <div className="min-h-[150px]">
                    {isLoading && (
                        <div className="flex items-center justify-center h-full">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            <p className="text-slate-600 ltr:ml-4 rtl:mr-4">{t.loading}</p>
                        </div>
                    )}
                    {error && (
                         <div className="flex items-center justify-center h-full">
                            <p className="text-red-600">{error}</p>
                        </div>
                    )}
                    {advice && !isLoading && (
                        <p className="text-slate-700 whitespace-pre-wrap">{advice}</p>
                    )}
                </div>

                <div className="mt-6 flex justify-end">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200">
                      {t.close}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default AdviceModal;
