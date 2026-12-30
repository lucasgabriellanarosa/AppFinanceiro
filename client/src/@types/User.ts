import type { AccountInterface } from "./Accounts";
import type { Category } from "./Categories";
import type { TransactionInterface } from "./Transactions";

export interface UserInterface {
  id: string;
  name: string;
  email: string;
  cpf: string;
  created_at: string;
  updated_at: string;
}

export type UserContextType = {
  user: UserInterface | null;
  setUser: React.Dispatch<React.SetStateAction<UserInterface | null>>;
};

export type UserDataContextType = {
  isPageLoading: boolean;
  setIsPageLoading: React.Dispatch<React.SetStateAction<boolean>>;

  categories: Category[];
  getCategories: () => Promise<void>;
  createCategory: (formData: Category) => Promise<void>;
  updateCategory: (formData: Category) => Promise<void>;
  deleteCategory: (category_id: string) => Promise<void>;

  accounts: AccountInterface[];
  getAccounts: () => Promise<void>;
  createAccount: (formData: { name: string; balance: number }) => Promise<void>;
  updateAccount: (account: AccountInterface, name: string, balance: string) => Promise<void>;
  deleteAccount: (account_id: string) => Promise<void>;

  transactions: TransactionInterface[];
  getTransactions: () => Promise<void>;
  createTransaction: (formData: TransactionInterface) => Promise<void>;
  deleteTransaction: (transaction_id: string) => Promise<void>;
  updateTransaction: (FormData: TransactionInterface) => Promise<void>;
  
};
