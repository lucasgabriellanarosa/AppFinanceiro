import { useState, type ReactNode } from "react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";
import type { TransactionType } from "@/@types/Transactions";
import {
  ALL,
  type FilterOptions,
  type SetFilter,
  type SortOrder,
  type TransactionFiltersState,
} from "@/hooks/useTransactionFilters";

const controlClass =
  "w-full rounded-md bg-white border border-neutral-200 py-2.5 px-3 text-xs text-neutral-600 outline-none focus:border-indigo-400";

const labelClass =
  "uppercase tracking-wider text-[11px] text-neutral-400 font-semibold";

const typeOptions: { value: TransactionType | typeof ALL; label: string }[] = [
  { value: ALL, label: "Todos os tipos" },
  { value: "income", label: "Entradas" },
  { value: "expense", label: "Saídas" },
  { value: "transaction", label: "Transferências" },
  { value: "correction", label: "Correções" },
];

const sortOptions: { value: SortOrder; label: string }[] = [
  { value: "desc", label: "Mais recentes primeiro" },
  { value: "asc", label: "Mais antigas primeiro" },
];

interface FieldProps {
  label: string;
  hideLabel?: boolean;
  children: ReactNode;
}

function Field({ label, hideLabel, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className={hideLabel ? "sr-only" : labelClass}>{label}</span>
      {children}
    </label>
  );
}

interface SelectFieldProps {
  label: string;
  hideLabel?: boolean;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}

function SelectField({
  label,
  hideLabel,
  value,
  onChange,
  options,
}: SelectFieldProps) {
  return (
    <Field label={label} hideLabel={hideLabel}>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${controlClass} appearance-none pr-9`}
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          size={16}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none"
        />
      </div>
    </Field>
  );
}

const toOptions = (values: string[], allLabel: string) => [
  { value: ALL, label: allLabel },
  ...values.map((value) => ({ value, label: value })),
];

interface TransactionFiltersProps {
  filters: TransactionFiltersState;
  options: FilterOptions;
  onChange: SetFilter;
  onReset: () => void;
  advancedCount: number;
  activeCount: number;
  resultCount: number;
  totalCount: number;
}

export default function TransactionFilters({
  filters,
  options,
  onChange,
  onReset,
  advancedCount,
  activeCount,
  resultCount,
  totalCount,
}: TransactionFiltersProps) {
  const [expanded, setExpanded] = useState(false);

  const isTransfer = filters.type === "transaction";
  const hasCategory = filters.type === "income" || filters.type === "expense";

  return (
    <div className="flex flex-col gap-2">
      <div className="relative">
        <Search
          size={16}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400"
        />
        <input
          type="text"
          aria-label="Pesquisar movimentação"
          placeholder="Pesquisar movimentação"
          value={filters.search}
          onChange={(event) => onChange("search", event.target.value)}
          className={`${controlClass} pl-9`}
        />
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <SelectField
          label="Tipo"
          hideLabel
          value={filters.type}
          onChange={(value) =>
            onChange("type", value as TransactionType | typeof ALL)
          }
          options={typeOptions}
        />

        <SelectField
          label="Ordenar por data"
          hideLabel
          value={filters.sort}
          onChange={(value) => onChange("sort", value as SortOrder)}
          options={sortOptions}
        />
      </div>

      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded((prev) => !prev)}
        className={`flex flex-row items-center justify-center gap-2 rounded-md bg-white border py-2.5 px-3 text-xs font-medium ${
          advancedCount > 0
            ? "border-indigo-400 text-indigo-600"
            : "border-neutral-200 text-neutral-600"
        }`}
      >
        <SlidersHorizontal size={14} />
        Mais filtros
        {advancedCount > 0 && (
          <span className="rounded-full bg-indigo-500 px-1.5 text-[10px] font-semibold text-white">
            {advancedCount}
          </span>
        )}
      </button>

      {expanded && (
        <div className="flex flex-col gap-3 rounded-md border border-neutral-200 bg-neutral-50 p-3">
          <div className="grid grid-cols-2 gap-2">
            <Field label="De">
              <input
                type="date"
                value={filters.dateFrom}
                max={filters.dateTo || undefined}
                onChange={(event) => onChange("dateFrom", event.target.value)}
                className={controlClass}
              />
            </Field>

            <Field label="Até">
              <input
                type="date"
                value={filters.dateTo}
                min={filters.dateFrom || undefined}
                onChange={(event) => onChange("dateTo", event.target.value)}
                className={controlClass}
              />
            </Field>
          </div>

          <SelectField
            label={isTransfer ? "Conta de origem" : "Conta"}
            value={filters.account}
            onChange={(value) => onChange("account", value)}
            options={toOptions(
              options.accounts,
              isTransfer ? "Todas as origens" : "Todas as contas",
            )}
          />

          {isTransfer && (
            <SelectField
              label="Conta que recebeu"
              value={filters.relatedAccount}
              onChange={(value) => onChange("relatedAccount", value)}
              options={toOptions(
                options.relatedAccounts,
                "Todas as contas de destino",
              )}
            />
          )}

          {hasCategory && (
            <SelectField
              label="Categoria"
              value={filters.category}
              onChange={(value) => onChange("category", value)}
              options={toOptions(options.categories, "Todas as categorias")}
            />
          )}

          {!isTransfer && !hasCategory && (
            <p className="text-[11px] text-neutral-400">
              Escolha “Entradas”, “Saídas” ou “Transferências” no tipo para
              filtrar por categoria ou conta de destino.
            </p>
          )}
        </div>
      )}

      <div className="flex flex-row items-center justify-between">
        <p className="text-[11px] text-neutral-500">
          {resultCount} de {totalCount}{" "}
          {totalCount === 1 ? "movimentação" : "movimentações"}
        </p>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="flex flex-row items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-indigo-500"
          >
            <X size={12} />
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}
