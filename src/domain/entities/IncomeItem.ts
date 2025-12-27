/**
 * IncomeItem Entity
 * Domain entity representing an income item in a budget
 */

export type IncomeType =
  | "Debit Card"
  | "Credit Card"
  | "Cash"
  | "Vales"
  | "Transfer"
  | "Check"
  | "Other";

export interface IncomeItem {
  _id?: string;
  description: string;
  amount: number;
  type: IncomeType;
}
