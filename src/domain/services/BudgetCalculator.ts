/**
 * Budget Calculator Service
 * Pure domain service for budget calculations
 */

import type { Budget } from "../entities/Budget";

export interface BudgetTotals {
  totalIncome: number;
  totalExpense: number;
  savings: number;
  savingsRate: number;
}

export class BudgetCalculator {
  /**
   * Calculate budget totals locally (for client-side calculations)
   * Pure function with no side effects
   */
  static calculateTotals(budget: Budget): BudgetTotals {
    const totalIncome = budget.incomeItems.reduce((sum, item) => sum + item.amount, 0);
    const totalExpense = budget.expenseItems.reduce((sum, item) => sum + item.amount, 0);
    const savings = totalIncome - totalExpense;
    const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;

    return {
      totalIncome,
      totalExpense,
      savings,
      savingsRate,
    };
  }
}
