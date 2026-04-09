import { subDays } from 'date-fns';

const today = new Date();

export const MOCK_TRANSACTIONS = [
  { id: '1', date: subDays(today, 2).toISOString(), amount: 2500, category: 'Salary', type: 'income', description: 'Monthly Salary' },
  { id: '2', date: subDays(today, 3).toISOString(), amount: 45, category: 'Food', type: 'expense', description: 'Lunch at Cafe' },
  { id: '3', date: subDays(today, 5).toISOString(), amount: 1500, category: 'Rent', type: 'expense', description: 'Monthly Rent' },
  { id: '4', date: subDays(today, 6).toISOString(), amount: 120, category: 'Entertainment', type: 'expense', description: 'Concert Tickets' },
  { id: '5', date: subDays(today, 8).toISOString(), amount: 60, category: 'Transport', type: 'expense', description: 'Gas Station' },
  { id: '6', date: subDays(today, 10).toISOString(), amount: 80, category: 'Utilities', type: 'expense', description: 'Electric Bill' },
  { id: '7', date: subDays(today, 12).toISOString(), amount: 200, category: 'Freelance', type: 'income', description: 'Design Work' },
  { id: '8', date: subDays(today, 15).toISOString(), amount: 55, category: 'Food', type: 'expense', description: 'Groceries' },
  { id: '9', date: subDays(today, 18).toISOString(), amount: 300, category: 'Shopping', type: 'expense', description: 'New Shoes' },
  { id: '10', date: subDays(today, 20).toISOString(), amount: 90, category: 'Food', type: 'expense', description: 'Dinner with friends' },
  { id: '11', date: subDays(today, 25).toISOString(), amount: 450, category: 'Shopping', type: 'expense', description: 'Electronics' },
  { id: '12', date: subDays(today, 28).toISOString(), amount: 2500, category: 'Salary', type: 'income', description: 'Last Month Salary' },
  { id: '13', date: subDays(today, 29).toISOString(), amount: 1200, category: 'Rent', type: 'expense', description: 'Last Month Rent' },
  { id: '14', date: subDays(today, 35).toISOString(), amount: 150, category: 'Entertainment', type: 'expense', description: 'Game Subscription' },
  { id: '15', date: subDays(today, 40).toISOString(), amount: 80, category: 'Food', type: 'expense', description: 'Weekend Groceries' },
];

export const CATEGORIES = ['All', 'Salary', 'Food', 'Rent', 'Entertainment', 'Transport', 'Utilities', 'Freelance', 'Shopping'];
