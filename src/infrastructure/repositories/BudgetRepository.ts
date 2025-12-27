/**
 * Budget Repository Implementation
 * Implements IBudgetRepository using BudgetApiAdapter
 */

import type { Budget } from "@/domain/entities/Budget";
import type { IBudgetRepository } from "@/domain/repositories/IBudgetRepository";
import type {
  AddExpenseItemDTO,
  AddIncomeItemDTO,
  BudgetStats,
  CreateBudgetDTO,
} from "@/shared/types/budget";

import { BudgetApiAdapter } from "../api/BudgetApiAdapter";

export class BudgetRepository implements IBudgetRepository {
  private apiAdapter: BudgetApiAdapter;

  constructor(apiAdapter?: BudgetApiAdapter) {
    this.apiAdapter = apiAdapter || new BudgetApiAdapter();
  }

  async getAll(filters?: { year?: number; month?: number }): Promise<Budget[]> {
    return await this.apiAdapter.fetchBudgets(filters);
  }

  async getById(id: string): Promise<Budget> {
    return await this.apiAdapter.fetchBudgetById(id);
  }

  async getStats(): Promise<BudgetStats> {
    return await this.apiAdapter.fetchBudgetStats();
  }

  async create(data: CreateBudgetDTO): Promise<Budget> {
    return await this.apiAdapter.createBudget(data);
  }

  async update(id: string, data: Partial<CreateBudgetDTO>): Promise<Budget> {
    return await this.apiAdapter.updateBudget(id, data);
  }

  async delete(id: string): Promise<void> {
    return await this.apiAdapter.deleteBudget(id);
  }

  async addIncomeItem(budgetId: string, data: AddIncomeItemDTO): Promise<Budget> {
    return await this.apiAdapter.addIncomeItem(budgetId, data);
  }

  async updateIncomeItems(budgetId: string, incomeItems: AddIncomeItemDTO[]): Promise<Budget> {
    return await this.apiAdapter.updateIncomeItems(budgetId, incomeItems);
  }

  async deleteIncomeItem(budgetId: string, itemId: string): Promise<Budget> {
    return await this.apiAdapter.deleteIncomeItem(budgetId, itemId);
  }

  async addExpenseItem(budgetId: string, data: AddExpenseItemDTO): Promise<Budget> {
    return await this.apiAdapter.addExpenseItem(budgetId, data);
  }

  async updateExpenseItems(budgetId: string, expenseItems: AddExpenseItemDTO[]): Promise<Budget> {
    return await this.apiAdapter.updateExpenseItems(budgetId, expenseItems);
  }

  async deleteExpenseItem(budgetId: string, itemId: string): Promise<Budget> {
    return await this.apiAdapter.deleteExpenseItem(budgetId, itemId);
  }
}
