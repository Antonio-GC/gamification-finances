/**
 * Update Budget Use Case
 * Handles the business logic for updating a budget
 */

import type { CreateBudgetDTO } from "@/shared/types/budget";

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class UpdateBudgetUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(id: string, data: Partial<CreateBudgetDTO>): Promise<Budget> {
    if (!id) {
      throw new Error("Budget ID is required");
    }

    // Business validations
    if (data.year !== undefined && data.year < 2020) {
      throw new Error("Year must be 2020 or later");
    }

    if (data.month !== undefined && (data.month < 0 || data.month > 11)) {
      throw new Error("Month must be between 0 and 11");
    }

    return await this.repository.update(id, data);
  }
}
