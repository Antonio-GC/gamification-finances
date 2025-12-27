/**
 * Delete Budget Use Case
 * Handles the business logic for deleting a budget
 */

import type { IBudgetRepository } from "../../repositories/IBudgetRepository";

export class DeleteBudgetUseCase {
  constructor(private repository: IBudgetRepository) {}

  async execute(id: string): Promise<void> {
    if (!id) {
      throw new Error("Budget ID is required");
    }

    return await this.repository.delete(id);
  }
}
