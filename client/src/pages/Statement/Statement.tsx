import CardContainer from "@/components/CardContainer";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import { useContext, useEffect } from "react";
import { UserDataContext } from "@/contexts/UserDataContext";

export default function Statement() {
  const { transactions, getTransactions } = useContext(UserDataContext);

  useEffect(() => {
    getTransactions();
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

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <p className="font-medium text-neutral-700">
            Nenhuma movimentação realizada
          </p>
          <p className="text-sm text-neutral-500">
            Você ainda não criou nenhuma movimentação.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          <CardContainer>
            <TransactionFilters />
          </CardContainer>

          <CardContainer>
            <TransactionList />
          </CardContainer>
        </div>
      )}
    </>
  );
}
