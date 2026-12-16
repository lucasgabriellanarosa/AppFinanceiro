import type { AccountInterface } from "./Accounts";
import type { Category } from "./Categories";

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
};
