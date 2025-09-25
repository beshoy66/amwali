import React, { useState } from 'react';
import type { Language } from '../App';
import SectionCard from './SectionCard';
import Pill from './Pill';
import ExpenseChart from './ExpenseChart';
import AddExpenseModal from './AddExpenseModal';
import AdviceModal from './AdviceModal';

// This type is needed by AdviceModal and ExpenseChart
export interface Expense {
  id: number;
  description: string;
  amount: number;
  category: 'Food' | 'Transport' | 'Bills' | 'Entertainment' | 'Other';
  date: string;
}

interface DashboardProps {
  onLogout: () => void;
  language: Language;
  toggleLanguage: () => void;
}

const translations = {
    en: {
        title: "Dashboard",
        logout: "Logout",
        overview: "Overview",
        totalExpenses: "Total Expenses",
        thisMonth: "This Month",
        recentExpenses: "Recent Expenses",
        analysis: "Spending Analysis",
        addExpense: "Add Expense",
        getAdvice: "Get AI Financial Advice",
        language: "العربية",
    },
    ar: {
        title: "لوحة التحكم",
        logout: "تسجيل الخروج",
        overview: "نظرة عامة",
        totalExpenses: "إجمالي المصاريف",
        thisMonth: "هذا الشهر",
        recentExpenses: "المصاريف الأخيرة",
        analysis: "تحليل الإنفاق",
        addExpense: "إضافة مصروف",
        getAdvice: "احصل على نصيحة مالية بالذكاء الاصطناعي",
        language: "English",
    }
};

const categoryTranslations = {
    en: {
        Food: "Food",
        Transport: "Transport",
        Bills: "Bills",
        Entertainment: "Entertainment",
        Other: "Other",
    },
    ar: {
        Food: "طعام",
        Transport: "مواصلات",
        Bills: "فواتير",
        Entertainment: "ترفيه",
        Other: "أخرى",
    }
};

const initialExpenses: Expense[] = [
    { id: 1, description: 'Grocery shopping', amount: 75.50, category: 'Food', date: '2024-07-21' },
    { id: 2, description: 'Monthly metro pass', amount: 55.00, category: 'Transport', date: '2024-07-20' },
    { id: 3, description: 'Electricity bill', amount: 120.00, category: 'Bills', date: '2024-07-19' },
    { id: 4, description: 'Cinema tickets', amount: 30.00, category: 'Entertainment', date: '2024-07-18' },
    { id: 5, description: 'Coffee with a friend', amount: 12.75, category: 'Food', date: '2024-07-17' },
];

const Dashboard: React.FC<DashboardProps> = ({ onLogout, language, toggleLanguage }) => {
    const t = translations[language];
    const catT = categoryTranslations[language];

    const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isAdviceModalOpen, setIsAdviceModalOpen] = useState(false);

    const handleAddExpense = (newExpense: { amount: number; description: string; category: string }) => {
        setExpenses(prev => [
            {
                ...newExpense,
                id: prev.length > 0 ? Math.max(...prev.map(e => e.id)) + 1 : 1,
                date: new Date().toISOString().split('T')[0],
                category: newExpense.category as Expense['category'],
            },
            ...prev
        ]);
    };
    
    const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);

    return (
        <>
            <div className="min-h-screen bg-slate-100">
                <header className="bg-white shadow-sm p-4 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-blue-600">Amwali</h1>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                         <button onClick={toggleLanguage} className="text-slate-600 hover:text-blue-600">
                            {t.language}
                        </button>
                        <button onClick={onLogout} className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
                           {t.logout}
                        </button>
                    </div>
                </header>

                <main className="container mx-auto p-4 md:p-8">
                    <h1 className="text-3xl font-bold text-slate-800 mb-6">{t.title}</h1>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
                        <SectionCard title={t.overview} className="lg:col-span-1">
                             <div className="text-center">
                                <p className="text-slate-600 text-lg">{t.totalExpenses}</p>
                                <p className="text-4xl font-bold text-slate-900 my-2">${totalExpenses.toFixed(2)}</p>
                                <Pill color="blue">{t.thisMonth}</Pill>
                            </div>
                        </SectionCard>
                         <SectionCard title={t.analysis} className="lg:col-span-2">
                           <ExpenseChart expenses={expenses} language={language} />
                        </SectionCard>
                    </div>

                    <div className="mb-6 flex flex-col sm:flex-row gap-4 justify-end">
                        <button onClick={() => setIsAddModalOpen(true)} className="px-5 py-2.5 font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm">
                            {t.addExpense}
                        </button>
                        <button onClick={() => setIsAdviceModalOpen(true)} className="px-5 py-2.5 font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 shadow-sm">
                            {t.getAdvice}
                        </button>
                    </div>

                     <SectionCard title={t.recentExpenses}>
                        <div className="space-y-4">
                            {expenses.slice(0, 5).map(expense => (
                                <div key={expense.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-lg">
                                    <div>
                                        <p className="font-semibold text-slate-800">{expense.description}</p>
                                        <p className="text-sm text-slate-500">{expense.date}</p>
                                    </div>
                                    <div className="text-right rtl:text-left">
                                        <p className="font-bold text-red-600 text-lg">-${expense.amount.toFixed(2)}</p>
                                        <Pill color="gray">{catT[expense.category]}</Pill>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SectionCard>
                </main>
            </div>
            
            <AddExpenseModal 
                isOpen={isAddModalOpen} 
                onClose={() => setIsAddModalOpen(false)} 
                onAddExpense={handleAddExpense}
                language={language}
            />
            <AdviceModal 
                isOpen={isAdviceModalOpen}
                onClose={() => setIsAdviceModalOpen(false)}
                expenses={expenses}
                language={language}
            />
        </>
    );
};

export default Dashboard;
