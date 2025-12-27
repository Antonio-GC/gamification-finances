/**
 * Create Budget Use Case
 * Handles the business logic for creating a new budget
 */

import type { CreateBudgetDTO } from "@/shared/types/budget";

import type { Budget } from "../../entities/Budget";
import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class CreateBudgetUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(data: CreateBudgetDTO): Promise<Budget> {
    // Business validations
    if (data.year < 2020) {
      throw new Error("Year must be 2020 or later");
    }

    if (data.month < 0 || data.month > 11) {
      throw new Error("Month must be between 0 and 11");
    }

    return await this.repository.create(data);
  }
}
