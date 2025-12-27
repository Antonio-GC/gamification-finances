/**
 * Get Budget Use Case
 * Handles the business logic for retrieving budgets
 */

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class GetBudgetUseCase {
  constructor(private repository: IBudgetRepository) {}

  async getAll(filters?: { year?: number; month?: number }): Promise<Budget[]> {
    return await this.repository.getAll(filters);
  }

  async getById(id: string): Promise<Budget> {
    if (!id) {
      throw new Error("Budget ID is required");
    }

    return await this.repository.getById(id);
  }

  async getStats() {
    return await this.repository.getStats();
  }
}
