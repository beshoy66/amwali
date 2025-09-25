import React, { useState } from 'react';
import { Language } from '../App';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddExpense: (expense: { amount: number; description: string; category: string }) => void;
  language: Language;
}

const translations = {
  en: {
    title: "Add New Expense",
    amount: "Amount",
    description: "Description",
    category: "Category",
    food: "Food",
    transport: "Transport",
    bills: "Bills",
    entertainment: "Entertainment",
    other: "Other",
    addExpense: "Add Expense",
    cancel: "Cancel",
  },
  ar: {
    title: "إضافة مصروف جديد",
    amount: "المبلغ",
    description: "الوصف",
    category: "الفئة",
    food: "طعام",
    transport: "مواصلات",
    bills: "فواتير",
    entertainment: "ترفيه",
    other: "أخرى",
    addExpense: "إضافة مصروف",
    cancel: "إلغاء",
  }
};

export const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ isOpen, onClose, onAddExpense, language }) => {
  const t = translations[language];
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Food');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount && description && category) {
      onAddExpense({ amount: parseFloat(amount), description, category });
      setAmount('');
      setDescription('');
      setCategory('Food');
      onClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
      <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md m-4">
        <h2 className="text-xl font-bold mb-4 text-slate-800">{t.title}</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="amount" className="block text-sm font-medium text-slate-700">{t.amount}</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="description" className="block text-sm font-medium text-slate-700">{t.description}</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="category" className="block text-sm font-medium text-slate-700">{t.category}</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
            >
              <option value="Food">{t.food}</option>
              <option value="Transport">{t.transport}</option>
              <option value="Bills">{t.bills}</option>
              <option value="Entertainment">{t.entertainment}</option>
              <option value="Other">{t.other}</option>
            </select>
          </div>
          <div className="mt-6 flex justify-end space-x-2 rtl:space-x-reverse">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 rounded-md hover:bg-slate-200">
              {t.cancel}
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700">
              {t.addExpense}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddExpenseModal;