import { createContext, useState } from "react";
import type { UserDataContextType } from "@/@types/User";
import type { Category } from "@/@types/Categories";
import { useEffect } from "react";
import axios from "axios";
import type { AccountInterface } from "@/@types/Accounts";
import { formatterBRLtoNumber } from "@/utils/formatter";

export const UserDataContext = createContext<UserDataContextType>({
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
});

export const UserDataProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isPageLoading, setIsPageLoading] = useState(true);

  const [accounts, setAccounts] = useState<AccountInterface[] | []>([]);
  const [categories, setCategories] = useState<Category[] | []>([]);

  // <----- ACCOUNTS ----->

  const getAccounts = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/accounts`, {
        withCredentials: true,
      });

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
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/categories`, {
      withCredentials: true,
    });

    if (res.status != 200) return;

    setCategories(res.data);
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

  useEffect(() => {
    const loadData = () => {
      setIsPageLoading(true);

      try {
        getAccounts();
        getCategories();
      } catch (error) {
        console.log(error);
      } finally {
        setIsPageLoading(false);
      }
    };
    loadData();
  }, []);

  if (isPageLoading) {
    return <h1>Carregando...</h1>;
  }
  return (
    <UserDataContext.Provider
      value={{
        categories,
        getCategories,
        createCategory,
        updateCategory,
        deleteCategory,

        accounts,
        getAccounts,
        createAccount,
        updateAccount,
        deleteAccount
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
