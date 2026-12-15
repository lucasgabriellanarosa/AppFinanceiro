import CardContainer from "@/components/CardContainer";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import { useEffect } from "react";
import axios from "axios";

export default function Statement() {

  const handleGetUserTransactions = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/transactions/`, {
      withCredentials: true,
    });
  };

  useEffect(() => {
    handleGetUserTransactions();
  }, []);

  return (
    <>
      <header className="flex flex-col gap-1">
        <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">
          HISTÓRICO
        </h2>
        <span className="text-base font-semibold text-indigo-500">
          Movimentações
        </span>
        <p className="text-xs text-neutral-600">
          Encontre, revise e organize tudo o que entrou ou saiu.
        </p>
      </header>

      <div className="flex flex-col gap-2">
        <CardContainer>
          <TransactionFilters />
        </CardContainer>

        <CardContainer>
          <TransactionList />
        </CardContainer>
      </div>
    </>
  );
}
