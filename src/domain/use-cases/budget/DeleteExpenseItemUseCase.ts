/**
 * Delete Expense Item Use Case
 * Handles the business logic for deleting an expense item from a budget
 */

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class DeleteExpenseItemUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(budgetId: string, itemId: string): Promise<Budget> {
    if (!budgetId) {
      throw new Error("Budget ID is required");
    }

    if (!itemId) {
      throw new Error("Item ID is required");
    }

    return await this.repository.deleteExpenseItem(budgetId, itemId);
  }
}
