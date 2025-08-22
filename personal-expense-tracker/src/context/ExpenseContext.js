import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { saveToLocalStorage, getFromLocalStorage } from '../utils/storage';

const ExpenseContext = createContext();

const initialState = {
  expenses: [],
  income: [],
  categories: ['Food', 'Travel', 'Bills', 'Shopping', 'Entertainment', 'Healthcare', 'Other'],
  filter: 'all'
};

const expenseReducer = (state, action) => {
  switch (action.type) {
    case 'LOAD_DATA':
      return {
        ...state,
        expenses: action.payload.expenses || [],
        income: action.payload.income || []
      };
    
    case 'ADD_EXPENSE':
      return {
        ...state,
        expenses: [...state.expenses, { ...action.payload, id: Date.now() }]
      };
    
    case 'ADD_INCOME':
      return {
        ...state,
        income: [...state.income, { ...action.payload, id: Date.now() }]
      };
    
    case 'EDIT_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(expense =>
          expense.id === action.payload.id ? action.payload : expense
        )
      };
    
    case 'DELETE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.filter(expense => expense.id !== action.payload)
      };
    
    case 'DELETE_INCOME':
      return {
        ...state,
        income: state.income.filter(income => income.id !== action.payload)
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    
    default:
      return state;
  }
};

export const ExpenseProvider = ({ children }) => {
  const [state, dispatch] = useReducer(expenseReducer, initialState);

  useEffect(() => {
    const savedData = getFromLocalStorage('expenseTrackerData');
    if (savedData) {
      dispatch({ type: 'LOAD_DATA', payload: savedData });
    }
  }, []);

  useEffect(() => {
    saveToLocalStorage('expenseTrackerData', {
      expenses: state.expenses,
      income: state.income
    });
  }, [state.expenses, state.income]);

  const addExpense = (expense) => {
    dispatch({ type: 'ADD_EXPENSE', payload: expense });
  };

  const addIncome = (income) => {
    dispatch({ type: 'ADD_INCOME', payload: income });
  };

  const editExpense = (expense) => {
    dispatch({ type: 'EDIT_EXPENSE', payload: expense });
  };

  const deleteExpense = (id) => {
    dispatch({ type: 'DELETE_EXPENSE', payload: id });
  };

  const deleteIncome = (id) => {
    dispatch({ type: 'DELETE_INCOME', payload: id });
  };

  const setFilter = (filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  const getTotalIncome = () => {
    return state.income.reduce((total, item) => total + parseFloat(item.amount), 0);
  };

  const getTotalExpenses = () => {
    return state.expenses.reduce((total, expense) => total + parseFloat(expense.amount), 0);
  };

  const getBalance = () => {
    return getTotalIncome() - getTotalExpenses();
  };

  const getFilteredExpenses = () => {
    if (state.filter === 'all') return state.expenses;
    return state.expenses.filter(expense => expense.category === state.filter);
  };

  const getCategoryTotals = () => {
    const totals = {};
    state.expenses.forEach(expense => {
      totals[expense.category] = (totals[expense.category] || 0) + parseFloat(expense.amount);
    });
    return totals;
  };

  return (
    <ExpenseContext.Provider value={{
      ...state,
      addExpense,
      addIncome,
      editExpense,
      deleteExpense,
      deleteIncome,
      setFilter,
      getTotalIncome,
      getTotalExpenses,
      getBalance,
      getFilteredExpenses,
      getCategoryTotals
    }}>
      {children}
    </ExpenseContext.Provider>
  );
};

export const useExpense = () => {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
};
