import { createContext, useEffect, useState } from "react";
import type { UserDataContextType } from "@/@types/User";
import type { Category } from "@/@types/Categories";
import axios from "axios";
import type { AccountInterface } from "@/@types/Accounts";
import { formatterBRLtoNumber } from "@/utils/formatter";
import type { TransactionInterface } from "@/@types/Transactions";

export const UserDataContext = createContext<UserDataContextType>({
  isPageLoading: false,
  setIsPageLoading: () => {},

  categories: [],
  getCategories: async () => {},
  createCategory: async () => {},
  updateCategory: async () => {},
  deleteCategory: async () => {},

  accounts: [],
  getAccounts: async () => {},
  createAccount: async () => {},
  updateAccount: async () => {},
  deleteAccount: async () => {},

  transactions: [],
  getTransactions: async () => {},
  createTransaction: async () => {},
  deleteTransaction: async () => {},
  updateTransaction: async () => {},
});

export const UserDataProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isPageLoading, setIsPageLoading] = useState(false);

  const [accounts, setAccounts] = useState<AccountInterface[] | []>([]);
  const [categories, setCategories] = useState<Category[] | []>([]);
  const [transactions, setTransactions] = useState<TransactionInterface[] | []>(
    [],
  );

  const loadData = async () => {
    setIsPageLoading(true);
    await getAccounts();
    await getCategories();
    setIsPageLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  // <----- ACCOUNTS ----->

  const getAccounts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/accounts`, {
        withCredentials: true,
      });

      if (res.status != 200) return;

      setAccounts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const createAccount = async (formData: { name: string; balance: number }) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/accounts/create`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status != 200) {
        console.log(res);
        return;
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const updateAccount = async (
    account: AccountInterface,
    name: string,
    balance: string,
  ) => {
    try {
      await axios.put(
        `${import.meta.env.VITE_API_URL}/accounts/edit/${account.id}`,
        { name, balance: formatterBRLtoNumber(balance) },
        { withCredentials: true },
      );
    } catch (error) {
      console.error(error);
    }
  };

  const deleteAccount = async (account_id: string) => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/accounts/delete/${account_id}`,
        {},
        { withCredentials: true },
      );

      getAccounts();
    } catch (error) {
      console.error(error);
    } finally {
    }
  };

  // <----- CATEGORIES ----->

  const getCategories = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/categories`,
        {
          withCredentials: true,
        },
      );

      if (res.status != 200) return;

      setCategories(res.data);
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const createCategory = async (formData: Category) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/create`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        getCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const updateCategory = async (formData: Category) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/edit/${formData.id}`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        getCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const deleteCategory = async (category_id: string) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/categories/delete/${category_id}`,
        { category_id },
        {
          withCredentials: true,
        },
      );

      if (res.status == 201) {
        getCategories();
      }
    } catch (error) {
      console.log(error);
      return;
    }
  };

  // <----- TRANSACTIONS ----->
  const getTransactions = async () => {
    try {
      const res = await axios.get(
        `${import.meta.env.VITE_API_URL}/transactions/`,
        {
          withCredentials: true,
        },
      );

      if (res.status != 200) return;

      const transactions = res.data.map(
        (transaction: TransactionInterface) => ({
          ...transaction,
          date: new Date(transaction.date),
        }),
      );

      setTransactions(transactions);
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const createTransaction = async (formData: TransactionInterface) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/transactions/create`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status != 201) return;

      setTransactions([
        ...transactions,
        {
          id: res.data.id,
          account: formData.account,
          amount: formData.amount,
          category: formData.category,
          date: formData.date,
          description: formData.description,
          related_account: formData.related_account,
          type: formData.type,
        },
      ]);
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const deleteTransaction = async (transaction_id: string) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/transactions/delete/${transaction_id}`,
        { transaction_id },
        {
          withCredentials: true,
        },
      );
      if (res.status != 200) return;

      setTransactions((prev) => prev.filter((t) => t.id !== transaction_id));
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const updateTransaction = async (formData: TransactionInterface) => {
    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/transactions/edit/${formData.id}`,
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.status != 200) return;
      
      const updatedTransactions = transactions.map((t) => {
        if (t.id === formData.id) {
          // Increment the clicked counter
          return {
            id: res.data.id,
            account: formData.account,
            amount: formData.amount,
            category: formData.category,
            date: formData.date,
            description: formData.description,
            related_account: formData.related_account,
            type: formData.type,
          };
        } else {
          return t;
        }
      });

      setTransactions(updatedTransactions);
    } catch (error) {
      console.log(error);
      return;
    }
  };

  if (isPageLoading) return;

  return (
    <UserDataContext.Provider
      value={{
        isPageLoading,
        setIsPageLoading,

        categories,
        getCategories,
        createCategory,
        updateCategory,
        deleteCategory,

        accounts,
        getAccounts,
        createAccount,
        updateAccount,
        deleteAccount,

        transactions,
        getTransactions,
        createTransaction,
        deleteTransaction,
        updateTransaction,
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
