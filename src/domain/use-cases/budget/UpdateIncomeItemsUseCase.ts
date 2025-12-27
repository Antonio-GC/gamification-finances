/**
 * Update Income Items Use Case
 * Handles the business logic for updating all income items in a budget
 */

import type { AddIncomeItemDTO } from "@/shared/types/budget";

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class UpdateIncomeItemsUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(budgetId: string, incomeItems: AddIncomeItemDTO[]): Promise<Budget> {
    if (!budgetId) {
      throw new Error("Budget ID is required");
    }

    // Business validations
    for (const item of incomeItems) {
      if (!item.description || item.description.trim().length === 0) {
        throw new Error("All income items must have a description");
      }

      if (item.amount <= 0) {
        throw new Error("All income amounts must be greater than 0");
      }

      if (!item.type) {
        throw new Error("All income items must have a type");
      }
    }

    return await this.repository.updateIncomeItems(budgetId, incomeItems);
  }
}
