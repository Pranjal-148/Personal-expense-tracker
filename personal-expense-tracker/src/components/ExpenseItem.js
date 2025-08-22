import React, { useState } from 'react';
import { useExpense } from '../context/ExpenseContext';

const ExpenseItem = ({ expense, type = 'expense' }) => {
  const { editExpense, deleteExpense, deleteIncome } = useExpense();
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(expense);

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    editExpense(editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(expense);
    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      if (type === 'expense') {
        deleteExpense(expense.id);
      } else {
        deleteIncome(expense.id);
      }
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-IN');
  };

  const getCategoryColor = (category) => {
    const colors = {
      'Food': 'bg-orange-100 text-orange-800',
      'Travel': 'bg-blue-100 text-blue-800',
      'Bills': 'bg-red-100 text-red-800',
      'Shopping': 'bg-purple-100 text-purple-800',
      'Entertainment': 'bg-pink-100 text-pink-800',
      'Healthcare': 'bg-green-100 text-green-800',
      'Income': 'bg-emerald-100 text-emerald-800',
      'Other': 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors['Other'];
  };

  if (isEditing && type === 'expense') {
    return (
      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-3">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <input
            type="text"
            value={editData.description}
            onChange={(e) => setEditData({...editData, description: e.target.value})}
            className="p-2 border border-gray-300 rounded"
            placeholder="Description"
          />
          <input
            type="number"
            value={editData.amount}
            onChange={(e) => setEditData({...editData, amount: parseFloat(e.target.value)})}
            className="p-2 border border-gray-300 rounded"
            placeholder="Amount"
          />
          <input
            type="date"
            value={editData.date}
            onChange={(e) => setEditData({...editData, date: e.target.value})}
            className="p-2 border border-gray-300 rounded"
          />
          <div className="flex space-x-2">
            <button
              onClick={handleSave}
              className="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="bg-gray-500 text-white px-3 py-1 rounded text-sm hover:bg-gray-600"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 mb-3 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <div className="flex items-center space-x-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(expense.category)}`}>
              {expense.category}
            </span>
            <h3 className="font-medium text-gray-900">{expense.description}</h3>
          </div>
          <p className="text-sm text-gray-500 mt-1">{formatDate(expense.date)}</p>
        </div>
        
        <div className="flex items-center space-x-4">
          <span className={`font-bold ${type === 'expense' ? 'text-red-600' : 'text-green-600'}`}>
            {type === 'expense' ? '-' : '+'}{formatCurrency(expense.amount)}
          </span>
          
          <div className="flex space-x-2">
            {type === 'expense' && (
              <button
                onClick={handleEdit}
                className="text-blue-600 hover:text-blue-800 p-1"
                title="Edit"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                </svg>
              </button>
            )}
            <button
              onClick={handleDelete}
              className="text-red-600 hover:text-red-800 p-1"
              title="Delete"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseItem;
