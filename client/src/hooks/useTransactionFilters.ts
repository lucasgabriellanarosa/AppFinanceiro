import { useMemo, useState } from "react";
import { endOfDay, parseISO, startOfDay } from "date-fns";
import type {
  TransactionInterface,
  TransactionType,
} from "@/@types/Transactions";

export const ALL = "all" as const;

export type SortOrder = "desc" | "asc";

export interface TransactionFiltersState {
  search: string;
  type: TransactionType | "all";
  sort: SortOrder;
  dateFrom: string;
  dateTo: string;
  account: string;
  relatedAccount: string; 
  category: string;
}

export interface FilterOptions {
  accounts: string[];
  relatedAccounts: string[];
  categories: string[];
}

export type SetFilter = <K extends keyof TransactionFiltersState>(
  key: K,
  value: TransactionFiltersState[K],
) => void;

export const initialFilters: TransactionFiltersState = {
  search: "",
  type: ALL,
  sort: "desc",
  dateFrom: "",
  dateTo: "",
  account: ALL,
  relatedAccount: ALL,
  category: ALL,
};

// Remove acentos e ignora maiúsculas, então "cafe" encontra "Café"
const normalize = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const unique = (values: (string | null)[]) =>
  [...new Set(values.filter((value): value is string => !!value))].sort(
    (a, b) => a.localeCompare(b, "pt-BR"),
  );

export function useTransactionFilters(transactions: TransactionInterface[]) {

  const [filters, setFilters] = useState<TransactionFiltersState>(initialFilters);

  const setFilter: SetFilter = (key, value) => {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };

      if (key === "type") {
        next.category = ALL;
        next.relatedAccount = ALL;
      }

      return next;
    });
  };

  const resetFilters = () => setFilters(initialFilters);

  // Só oferece opções que existem nos dados do usuário
  const options = useMemo<FilterOptions>(() => {
    const categorySource =
      filters.type === "income" || filters.type === "expense"
        ? transactions.filter((t) => t.type === filters.type)
        : [];

    return {
      accounts: unique(transactions.map((t) => t.account)),
      relatedAccounts: unique(
        transactions
          .filter((t) => t.type === "transaction")
          .map((t) => t.related_account),
      ),
      categories: unique(categorySource.map((t) => t.category)),
    };
  }, [transactions, filters.type]);

  const filtered = useMemo(() => {
    const search = normalize(filters.search.trim());
    const from = filters.dateFrom
      ? startOfDay(parseISO(filters.dateFrom))
      : null;
    const to = filters.dateTo ? endOfDay(parseISO(filters.dateTo)) : null;

    return transactions
      .filter((t) => {
        const date = new Date(t.date);

        if (filters.type !== ALL && t.type !== filters.type) return false;
        if (search && !normalize(t.description ?? "").includes(search))
          return false;
        if (from && date < from) return false;
        if (to && date > to) return false;
        if (filters.account !== ALL && t.account !== filters.account)
          return false;
        if (
          filters.relatedAccount !== ALL &&
          t.related_account !== filters.relatedAccount
        ) {
          return false;
        }
        if (filters.category !== ALL && t.category !== filters.category)
          return false;

        return true;
      })
      .sort((a, b) => {
        const diff = new Date(a.date).getTime() - new Date(b.date).getTime();
        return filters.sort === "asc" ? diff : -diff;
      });
  }, [transactions, filters]);

  // Filtros que ficam dentro do painel "Mais filtros"
  const advancedCount =
    [filters.dateFrom, filters.dateTo].filter(Boolean).length +
    [filters.account, filters.relatedAccount, filters.category].filter(
      (value) => value !== ALL,
    ).length;

  const activeCount =
    advancedCount +
    (filters.search.trim() ? 1 : 0) +
    (filters.type !== ALL ? 1 : 0);

  return {
    filters,
    setFilter,
    resetFilters,
    options,
    filtered,
    advancedCount,
    activeCount,
  };
}
