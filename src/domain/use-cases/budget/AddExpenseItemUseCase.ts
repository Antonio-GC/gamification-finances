/**
 * Add Expense Item Use Case
 * Handles the business logic for adding expense items to a budget
 */

import type { AddExpenseItemDTO } from "@/shared/types/budget";

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class AddExpenseItemUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(budgetId: string, data: AddExpenseItemDTO): Promise<Budget> {
    if (!budgetId) {
      throw new Error("Budget ID is required");
    }

    // Business validations
    if (!data.description || data.description.trim().length === 0) {
      throw new Error("Expense description is required");
    }

    if (data.amount <= 0) {
      throw new Error("Expense amount must be greater than 0");
    }

    return await this.repository.addExpenseItem(budgetId, data);
  }
}
