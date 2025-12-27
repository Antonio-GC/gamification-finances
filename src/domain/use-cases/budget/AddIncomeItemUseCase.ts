/**
 * Add Income Item Use Case
 * Handles the business logic for adding income items to a budget
 */

import type { AddIncomeItemDTO } from "@/shared/types/budget";

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class AddIncomeItemUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(budgetId: string, data: AddIncomeItemDTO): Promise<Budget> {
    if (!budgetId) {
      throw new Error("Budget ID is required");
    }

    // Business validations
    if (!data.description || data.description.trim().length === 0) {
      throw new Error("Income description is required");
    }

    if (data.amount <= 0) {
      throw new Error("Income amount must be greater than 0");
    }

    if (!data.type) {
      throw new Error("Income type is required");
    }

    return await this.repository.addIncomeItem(budgetId, data);
  }
}
