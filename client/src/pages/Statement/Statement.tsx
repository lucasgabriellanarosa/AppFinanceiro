import CardContainer from "@/components/CardContainer";
import TransactionFilters from "./components/TransactionFilters";
import TransactionList from "./components/TransactionList";
import TransactionDialog from "./components/TransactionDialog";
import { useTransactionFilters } from "@/hooks/useTransactionFilters";
import { useContext, useEffect, useState } from "react";
import { UserDataContext } from "@/contexts/UserDataContext";
import type { TransactionInterface } from "@/@types/Transactions";

export default function Statement() {
  const {
    transactions,
    getTransactions,
    deleteTransaction,
    updateTransaction,
  } = useContext(UserDataContext);
  const [selected, setSelected] = useState<TransactionInterface | null>(null);

  const {
    filters,
    setFilter,
    resetFilters,
    options,
    filtered,
    advancedCount,
    activeCount,
  } = useTransactionFilters(transactions);

  useEffect(() => {
    getTransactions();
  }, []);

  const handleSave = async (transaction: TransactionInterface) => {
    if (!selected?.id) return;

    try {
      const res = await updateTransaction(transaction);

      console.log("Salvar alterações:", res);
    } catch (error) {
      console.log(error);
    }
    setSelected(null);
  };

  const handleDelete = async () => {
    if (!selected?.id) return;

    try {
      const res = await deleteTransaction(selected.id);

      console.log(res);
    } catch (error) {
      console.log(error);
    }
    setSelected(null);
  };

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
            <TransactionFilters
              filters={filters}
              options={options}
              onChange={setFilter}
              onReset={resetFilters}
              advancedCount={advancedCount}
              activeCount={activeCount}
              resultCount={filtered.length}
              totalCount={transactions.length}
            />
          </CardContainer>

          <CardContainer>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
                <p className="font-medium text-neutral-700">
                  Nenhuma movimentação encontrada
                </p>
                <p className="text-sm text-neutral-500">
                  Nenhuma movimentação corresponde aos filtros escolhidos.
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <TransactionList transactions={filtered} onSelect={setSelected} />
            )}
          </CardContainer>
        </div>
      )}

      <TransactionDialog
        transaction={selected}
        onClose={() => setSelected(null)}
        onSave={handleSave}
        onDelete={handleDelete}
      />
    </>
  );
}
