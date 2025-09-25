import React from 'react';
import type { Expense } from './Dashboard';
import type { Language } from '../App';
import Pill from './Pill';

interface ExpenseChartProps {
    expenses: Expense[];
    language: Language;
}

const categoryColors: { [key in Expense['category']]: string } = {
    Food: 'bg-yellow-400',
    Transport: 'bg-blue-400',
    Bills: 'bg-red-400',
    Entertainment: 'bg-violet-400',
    Other: 'bg-slate-400',
};

const categoryToPillColor: { [key in Expense['category']]: 'yellow' | 'blue' | 'red' | 'violet' | 'gray' } = {
    Food: 'yellow',
    Transport: 'blue',
    Bills: 'red',
    Entertainment: 'violet',
    Other: 'gray',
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

const ExpenseChart: React.FC<ExpenseChartProps> = ({ expenses, language }) => {
    const catT = categoryTranslations[language];

    const dataByCategory = expenses.reduce((acc, expense) => {
        acc[expense.category] = (acc[expense.category] || 0) + expense.amount;
        return acc;
    }, {} as { [key in Expense['category']]: number });

    const categories: Expense['category'][] = ['Food', 'Transport', 'Bills', 'Entertainment', 'Other'];
    const totalExpenses = Object.values(dataByCategory).reduce((sum, amount) => sum + amount, 0);

    if (totalExpenses === 0) {
        const noDataText = language === 'en' ? 'No expense data to display.' : 'لا توجد بيانات مصاريف لعرضها.';
        return <div className="flex items-center justify-center h-[100px] text-slate-500">{noDataText}</div>;
    }
    
    return (
        <div>
            <div className="flex w-full h-8 bg-slate-200 rounded-full overflow-hidden mb-4">
                {categories.map(category => {
                    const amount = dataByCategory[category] || 0;
                    if (amount === 0) return null;
                    const percentage = (amount / totalExpenses) * 100;
                    return (
                        <div
                            key={category}
                            className={`h-full ${categoryColors[category]}`}
                            style={{ width: `${percentage}%` }}
                            title={`${catT[category]}: $${amount.toFixed(2)}`}
                        />
                    );
                })}
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center">
                 {categories.map(category => {
                    const amount = dataByCategory[category];
                    if (!amount) return null;
                     return (
                        <div key={category} className="flex items-center space-x-2 rtl:space-x-reverse">
                            <Pill color={categoryToPillColor[category]}>{catT[category]}</Pill>
                            <span className="font-medium text-slate-700">${amount.toFixed(2)}</span>
                        </div>
                    );
                 })}
            </div>
        </div>
    );
};

export default ExpenseChart;
