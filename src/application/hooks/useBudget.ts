import { useState, useCallback, useMemo } from "react";

import type { Budget } from "@/domain/entities/Budget";
import {
  CreateBudgetUseCase,
  GetBudgetUseCase,
  UpdateBudgetUseCase,
  DeleteBudgetUseCase,
  AddIncomeItemUseCase,
  AddExpenseItemUseCase,
  UpdateIncomeItemsUseCase,
  DeleteIncomeItemUseCase,
  DeleteExpenseItemUseCase,
} from "@/domain/use-cases/budget";
import { repositoryFactory } from "@/infrastructure/factories/RepositoryFactory";
import type { AddExpenseItemDTO, AddIncomeItemDTO, CreateBudgetDTO } from "@/shared/types/budget";

export const useBudget = () => {
  const [ budgets, setBudgets ] = useState<Budget[]>([]);
  const [ currentBudget, setCurrentBudget ] = useState<Budget | null>(null);
  const [ isLoading, setIsLoading ] = useState(false);
  const [ error, setError ] = useState<string | null>(null);

  // Initialize use cases with repository
  const useCases = useMemo(() => {
    const repository = repositoryFactory.getBudgetRepository();
    return {
      createBudget: new CreateBudgetUseCase(repository),
      getBudget: new GetBudgetUseCase(repository),
      updateBudget: new UpdateBudgetUseCase(repository),
      deleteBudget: new DeleteBudgetUseCase(repository),
      addIncomeItem: new AddIncomeItemUseCase(repository),
      addExpenseItem: new AddExpenseItemUseCase(repository),
      updateIncomeItems: new UpdateIncomeItemsUseCase(repository),
      deleteIncomeItem: new DeleteIncomeItemUseCase(repository),
      deleteExpenseItem: new DeleteExpenseItemUseCase(repository),
    };
  }, []);

  const fetchBudgets = useCallback(
    async (filters?: { year?: number; month?: number }) => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await useCases.getBudget.getAll(filters);
        setBudgets(data);
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch budgets";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.getBudget ]
  );

  const fetchBudgetById = useCallback(
    async (id: string) => {
      try {
        setIsLoading(true);
        setError(null);
        const data = await useCases.getBudget.getById(id);
        setCurrentBudget(data);
        return data;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to fetch budget";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.getBudget ]
  );

  const createBudget = useCallback(
    async (data: CreateBudgetDTO) => {
      try {
        setIsLoading(true);
        setError(null);
        const newBudget = await useCases.createBudget.execute(data);
        setBudgets((prev) => [ ...prev, newBudget ]);
        return newBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to create budget";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.createBudget ]
  );

  const updateBudget = useCallback(
    async (id: string, data: Partial<CreateBudgetDTO>) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.updateBudget.execute(id, data);
        setBudgets((prev) => prev.map((b) => (b._id === id ? updatedBudget : b)));
        if (currentBudget?._id === id) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to update budget";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.updateBudget, currentBudget ]
  );

  const deleteBudget = useCallback(
    async (id: string) => {
      try {
        setIsLoading(true);
        setError(null);
        await useCases.deleteBudget.execute(id);
        setBudgets((prev) => prev.filter((b) => b._id !== id));
        if (currentBudget?._id === id) {
          setCurrentBudget(null);
        }
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to delete budget";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.deleteBudget, currentBudget ]
  );

  const addIncomeItem = useCallback(
    async (budgetId: string, data: AddIncomeItemDTO) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.addIncomeItem.execute(budgetId, data);
        setBudgets((prev) => prev.map((b) => (b._id === budgetId ? updatedBudget : b)));
        if (currentBudget?._id === budgetId) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to add income item";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.addIncomeItem, currentBudget ]
  );

  const updateIncomeItems = useCallback(
    async (budgetId: string, incomeItems: AddIncomeItemDTO[]) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.updateIncomeItems.execute(budgetId, incomeItems);
        setBudgets((prev) => prev.map((b) => (b._id === budgetId ? updatedBudget : b)));
        if (currentBudget?._id === budgetId) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to update income items";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.updateIncomeItems, currentBudget ]
  );

  const deleteIncomeItem = useCallback(
    async (budgetId: string, itemId: string) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.deleteIncomeItem.execute(budgetId, itemId);
        setBudgets((prev) => prev.map((b) => (b._id === budgetId ? updatedBudget : b)));
        if (currentBudget?._id === budgetId) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to delete income item";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.deleteIncomeItem, currentBudget ]
  );

  const addExpenseItem = useCallback(
    async (budgetId: string, data: AddExpenseItemDTO) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.addExpenseItem.execute(budgetId, data);
        setBudgets((prev) => prev.map((b) => (b._id === budgetId ? updatedBudget : b)));
        if (currentBudget?._id === budgetId) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to add expense item";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.addExpenseItem, currentBudget ]
  );

  const deleteExpenseItem = useCallback(
    async (budgetId: string, itemId: string) => {
      try {
        setIsLoading(true);
        setError(null);
        const updatedBudget = await useCases.deleteExpenseItem.execute(budgetId, itemId);
        setBudgets((prev) => prev.map((b) => (b._id === budgetId ? updatedBudget : b)));
        if (currentBudget?._id === budgetId) {
          setCurrentBudget(updatedBudget);
        }
        return updatedBudget;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to delete expense item";
        setError(errorMessage);
        throw err;
      } finally {
        setIsLoading(false);
      }
    },
    [ useCases.deleteExpenseItem, currentBudget ]
  );

  return {
    budgets,
    currentBudget,
    isLoading,
    error,
    fetchBudgets,
    fetchBudgetById,
    createBudget,
    updateBudget,
    deleteBudget,
    addIncomeItem,
    updateIncomeItems,
    deleteIncomeItem,
    addExpenseItem,
    deleteExpenseItem,
  };
};
