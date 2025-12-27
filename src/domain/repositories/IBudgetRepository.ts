/**
 * Budget Repository Interface
 * Defines the contract for budget data access
 */

import type { AddExpenseItemDTO, AddIncomeItemDTO, BudgetStats, CreateBudgetDTO } from "@/shared/types/budget";

import type { Budget } from "../entities/Budget";

export interface IBudgetRepository {
  /**
   * Get all budgets for the authenticated user
   */
  getAll(filters?: { year?: number; month?: number }): Promise<Budget[]>;

  /**
   * Get budget by ID
   */
  getById(id: string): Promise<Budget>;

  /**
   * Get budget statistics
   */
  getStats(): Promise<BudgetStats>;

  /**
   * Create a new budget
   */
  create(data: CreateBudgetDTO): Promise<Budget>;

  /**
   * Update budget
   */
  update(id: string, data: Partial<CreateBudgetDTO>): Promise<Budget>;

  /**
   * Delete budget
   */
  delete(id: string): Promise<void>;

  /**
   * Add a single income item to a budget
   */
  addIncomeItem(budgetId: string, data: AddIncomeItemDTO): Promise<Budget>;

  /**
   * Update all income items
   */
  updateIncomeItems(budgetId: string, incomeItems: AddIncomeItemDTO[]): Promise<Budget>;

  /**
   * Delete an income item
   */
  deleteIncomeItem(budgetId: string, itemId: string): Promise<Budget>;

  /**
   * Add a single expense item to a budget
   */
  addExpenseItem(budgetId: string, data: AddExpenseItemDTO): Promise<Budget>;

  /**
   * Update all expense items
   */
  updateExpenseItems(budgetId: string, expenseItems: AddExpenseItemDTO[]): Promise<Budget>;

  /**
   * Delete an expense item
   */
  deleteExpenseItem(budgetId: string, itemId: string): Promise<Budget>;
}
