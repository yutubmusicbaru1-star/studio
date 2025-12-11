import type { Transaction, Category } from './types';

export const initialTransactions: Transaction[] = [
  {
    id: '1',
    type: 'income',
    amount: 2500,
    category: 'Salary',
    description: 'Monthly salary',
    date: new Date(new Date().setDate(1)).toISOString(),
  },
  {
    id: '2',
    type: 'expense',
    amount: 150,
    category: 'Food',
    description: 'Groceries for the week',
    date: new Date(new Date().setDate(2)).toISOString(),
  },
  {
    id: '3',
    type: 'expense',
    amount: 75,
    category: 'Transport',
    description: 'Monthly bus pass',
    date: new Date(new Date().setDate(3)).toISOString(),
  },
  {
    id: '4',
    type: 'income',
    amount: 300,
    category: 'Freelance',
    description: 'Web design project',
    date: new Date(new Date().setDate(5)).toISOString(),
  },
  {
    id: '5',
    type: 'expense',
    amount: 45,
    category: 'Entertainment',
    description: 'Movie tickets',
    date: new Date(new Date().setDate(7)).toISOString(),
  },
];

export const initialCategories: Category[] = [
  { id: '1', name: 'Salary' },
  { id: '2', name: 'Freelance' },
  { id: '3', name: 'Food' },
  { id: '4', name: 'Transport' },
  { id: '5', name: 'Entertainment' },
  { id: '6', name: 'Utilities' },
  { id: '7', name: 'Other' },
];
