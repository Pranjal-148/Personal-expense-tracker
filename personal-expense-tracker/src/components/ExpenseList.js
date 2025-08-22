import React from 'react';
import { useExpense } from '../context/ExpenseContext';
import ExpenseItem from './ExpenseItem';

const ExpenseList = () => {
  const { getFilteredExpenses, income, categories, filter, setFilter } = useExpense();
  
  const expenses = getFilteredExpenses();
  const allTransactions = [...expenses.map(e => ({...e, type: 'expense'})), ...income.map(i => ({...i, type: 'income'}))];
  const sortedTransactions = allTransactions.sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 md:mb-0">Recent Transactions</h2>
        
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'all' 
                ? 'bg-primary-600 text-white' 
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All
          </button>
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                filter === category 
                  ? 'bg-primary-600 text-white' 
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {sortedTransactions.length === 0 ? (
          <div className="text-center py-8">
            <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="mt-2 text-sm font-medium text-gray-900">No transactions</h3>
            <p className="mt-1 text-sm text-gray-500">Get started by adding your first transaction.</p>
          </div>
        ) : (
          sortedTransactions.map(transaction => (
            <ExpenseItem 
              key={`${transaction.type}-${transaction.id}`}
              expense={transaction} 
              type={transaction.type}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ExpenseList;
