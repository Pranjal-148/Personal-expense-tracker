import React from 'react';
import { useExpense } from '../context/ExpenseContext';

const SummaryCards = () => {
  const { getTotalIncome, getTotalExpenses, getBalance } = useExpense();

  const totalIncome = getTotalIncome();
  const totalExpenses = getTotalExpenses();
  const balance = getBalance();

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-green-50 p-6 rounded-lg shadow-md border-l-4 border-green-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-green-600 text-sm font-medium">Total Income</p>
            <p className="text-2xl font-bold text-green-800">{formatCurrency(totalIncome)}</p>
          </div>
          <div className="bg-green-100 p-3 rounded-full">
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className="bg-red-50 p-6 rounded-lg shadow-md border-l-4 border-red-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-red-600 text-sm font-medium">Total Expenses</p>
            <p className="text-2xl font-bold text-red-800">{formatCurrency(totalExpenses)}</p>
          </div>
          <div className="bg-red-100 p-3 rounded-full">
            <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 12H4"></path>
            </svg>
          </div>
        </div>
      </div>

      <div className={`${balance >= 0 ? 'bg-blue-50' : 'bg-orange-50'} p-6 rounded-lg shadow-md border-l-4 ${balance >= 0 ? 'border-blue-500' : 'border-orange-500'}`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`${balance >= 0 ? 'text-blue-600' : 'text-orange-600'} text-sm font-medium`}>Balance</p>
            <p className={`text-2xl font-bold ${balance >= 0 ? 'text-blue-800' : 'text-orange-800'}`}>{formatCurrency(balance)}</p>
          </div>
          <div className={`${balance >= 0 ? 'bg-blue-100' : 'bg-orange-100'} p-3 rounded-full`}>
            <svg className={`w-6 h-6 ${balance >= 0 ? 'text-blue-600' : 'text-orange-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryCards;
