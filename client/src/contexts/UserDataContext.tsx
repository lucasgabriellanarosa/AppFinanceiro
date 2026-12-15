import { createContext, useState } from "react";
import type { UserDataContextType } from "@/@types/User";
import type { Category } from "@/@types/Categories";
import { useEffect } from "react";
import axios from "axios";
import type { AccountInterface } from "@/@types/Accounts";

export const UserDataContext = createContext<UserDataContextType>({
  categories: [],
  getCategories: async () => {},
  createCategory: async () => {},
  updateCategory: async () => {},
  deleteCategory: async () => {},

  accounts: [],
  getAccounts: async () => {},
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
      }}
    >
      {children}
    </UserDataContext.Provider>
  );
};
