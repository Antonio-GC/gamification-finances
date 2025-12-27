/**
 * ExpenseItem Entity
 * Domain entity representing an expense item in a budget
 */

export interface ExpenseItem {
  _id?: string;
  description: string;
  amount: number;
}
