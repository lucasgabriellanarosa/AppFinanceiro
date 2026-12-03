import { createContext, useState } from "react";
import type { UserContextType, UserInterface } from "@/@types/User";
import { useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export const AuthContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
});

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserInterface | null>(null);
  const [isPageLoading, setIsPageLoading] = useState(true);

  const navigate = useNavigate();

  const getUser = async () => {
    try {
      const res = await axios.get(`${import.meta.env.VITE_API_URL}/auth`, {
        withCredentials: true,
      });

      if (res.status === 200) {
        setUser(res.data);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (error.response?.status === 401) {
          navigate("/login", { replace: true });
          return;
        }
      }

      console.error("Erro ao buscar usuário:", error);
    }

    setIsPageLoading(false);
  };

  useEffect(() => {
    getUser();
  }, [navigate]);

  if(isPageLoading){
    return <h1>Carregando...</h1>
  }

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};
