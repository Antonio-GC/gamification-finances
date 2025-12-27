/**
 * Repository Factory
 * Centralizes the creation of repository instances
 * Facilitates dependency injection and testing
 */

import type { IBudgetRepository } from "@/domain/repositories/IBudgetRepository";

import { BudgetApiAdapter } from "../api/BudgetApiAdapter";
import { BudgetRepository } from "../repositories/BudgetRepository";

class RepositoryFactory {
  private budgetRepository: IBudgetRepository | null = null;

  /**
   * Get or create BudgetRepository instance
   * Uses singleton pattern to ensure single instance
   */
  getBudgetRepository(): IBudgetRepository {
    if (!this.budgetRepository) {
      const apiAdapter = new BudgetApiAdapter();
      this.budgetRepository = new BudgetRepository(apiAdapter);
    }
    return this.budgetRepository;
  }

  /**
   * Create a new BudgetRepository instance (useful for testing)
   */
  createBudgetRepository(apiAdapter?: BudgetApiAdapter): IBudgetRepository {
    return new BudgetRepository(apiAdapter);
  }

  /**
   * Reset all repository instances (useful for testing)
   */
  reset(): void {
    this.budgetRepository = null;
  }
}

// Export singleton instance
export const repositoryFactory = new RepositoryFactory();
