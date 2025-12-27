/**
 * Budget Entity
 * Domain entity representing a budget
 */

import type { ExpenseItem } from "./ExpenseItem";
import type { IncomeItem } from "./IncomeItem";

export interface Budget {
  _id: string;
  userId: string;
  year: number;
  month: number;
  incomeItems: IncomeItem[];
  expenseItems: ExpenseItem[];
  createdAt: string;
  updatedAt: string;
  // Virtual properties
  totalIncome?: number;
  totalExpense?: number;
  netSavings?: number;
  savingsRate?: number;
}
