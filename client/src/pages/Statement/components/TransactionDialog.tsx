import { useContext, useEffect, useState } from "react";
import { ChevronDown, Trash2 } from "lucide-react";
import { format, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  TransactionInterface,
  TransactionType,
} from "@/@types/Transactions";
import { UserDataContext } from "@/contexts/UserDataContext";
import { formatterBRLtoNumber, formatterToBRL, onChangeFormatterToBRL } from "@/utils/formatter";

const labelClass =
  "uppercase tracking-wider text-[11px] text-neutral-400 font-semibold";

const selectClass =
  "w-full appearance-none rounded-md bg-white border border-neutral-200 py-2.5 pl-3 pr-9 text-xs text-neutral-600 outline-none focus:border-indigo-400";

const typeOptions = [
  { value: "income", label: "Entrada" },
  { value: "expense", label: "Saída" },
  { value: "transaction", label: "Transferência" },
  { value: "correction", label: "Correção" },
];

interface SelectFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
}: SelectFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id} className={labelClass}>
        {label}
      </Label>

      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={selectClass}
        >
          {placeholder && <option value="">{placeholder}</option>}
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
    </div>
  );
}

interface TransactionForm {
  description: string;
  amount: string;
  date: string;
  type: TransactionType;
  account: string;
  related_account: string;
  category: string;
}

const emptyForm: TransactionForm = {
  description: "",
  amount: formatterToBRL(0),
  date: "",
  type: "expense",
  account: "",
  related_account: "",
  category: "",
};

interface TransactionDialogProps {
  transaction: TransactionInterface | null;
  onClose: () => void;
  onSave: (transaction: TransactionInterface) => void;
  onDelete: () => void;
}

export default function TransactionDialog({
  transaction,
  onClose,
  onSave,
  onDelete,
}: TransactionDialogProps) {
  const [form, setForm] = useState<TransactionForm>(emptyForm);
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const { accounts, categories } = useContext(UserDataContext);

  useEffect(() => {
    setConfirmingDelete(false);

    if (transaction) {
      setForm({
        description: transaction.description,
        amount: formatterToBRL(transaction.amount),
        date: format(new Date(transaction.date), "yyyy-MM-dd"),
        type: transaction.type,
        account: transaction.account,
        related_account: transaction.related_account ?? "",
        category: transaction.category ?? "",
      });
    }
  }, [transaction]);

  function handleChange(field: keyof TransactionForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  // Trocar o tipo limpa os campos que só existem em outros tipos
  function handleTypeChange(type: string) {
    setForm((prev) => ({
      ...prev,
      type: type as TransactionType,
      related_account: "",
      category: "",
    }));
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (!transaction) return;

    onSave({
      ...transaction,
      description: form.description.trim(),
      amount: formatterBRLtoNumber(form.amount),
      date: parseISO(form.date),
      type: form.type,
      account: form.account,
      related_account: form.related_account || null,
      category: form.category || null,
    });
  }

  const isTransfer = form.type === "transaction";
  const hasCategory = form.type === "income" || form.type === "expense";
  const isInvalid = !form.description.trim() || !form.amount || !form.date;

  const accountOptions = accounts.map((account) => ({
    value: account.name,
    label: account.name,
  }));

  const relatedAccountOptions = accountOptions.filter(
    (option) => option.value !== form.account,
  );

  const categoryOptions = categories.map((category) => ({
    value: category.name,
    label: category.name,
  }));

  return (
    <Dialog
      open={transaction !== null}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-indigo-500">
            Editar movimentação
          </DialogTitle>
          <DialogDescription className="text-xs">
            Altere os dados ou exclua esta movimentação.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="transaction-description" className={labelClass}>
              Descrição
            </Label>
            <Input
              id="transaction-description"
              value={form.description}
              onChange={(event) =>
                handleChange("description", event.target.value)
              }
              placeholder="Ex: Aluguel"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <Label htmlFor="transaction-amount" className={labelClass}>
                Valor
              </Label>
              {/* <Input
                id="transaction-amount"
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(event) => handleChange("amount", event.target.value)}
              /> */}
              <Input
                id="transaction-amount"
                value={form.amount}
                onChange={(e) => handleChange("amount", onChangeFormatterToBRL(e))}
                min={0}
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="transaction-date" className={labelClass}>
                Data
              </Label>
              <Input
                id="transaction-date"
                type="date"
                value={form.date}
                onChange={(event) => handleChange("date", event.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SelectField
              id="transaction-type"
              label="Tipo"
              value={form.type}
              onChange={handleTypeChange}
              options={typeOptions}
            />

            <SelectField
              id="transaction-account"
              label={isTransfer ? "Conta de origem" : "Conta"}
              value={form.account}
              onChange={(value) => handleChange("account", value)}
              options={accountOptions}
            />
          </div>

          {isTransfer && (
            <SelectField
              id="transaction-related-account"
              label="Conta de destino"
              value={form.related_account}
              onChange={(value) => handleChange("related_account", value)}
              options={relatedAccountOptions}
            />
          )}

          {hasCategory && (
            <SelectField
              id="transaction-category"
              label="Categoria"
              value={form.category}
              onChange={(value) => handleChange("category", value)}
              options={categoryOptions}
            />
          )}

          {confirmingDelete ? (
            <>
              <p className="text-xs text-neutral-600">
                Excluir esta movimentação? Essa ação não pode ser desfeita.
              </p>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setConfirmingDelete(false)}
                >
                  Voltar
                </Button>

                <Button
                  type="button"
                  onClick={onDelete}
                  className="bg-red-600 text-white hover:bg-red-700"
                >
                  Sim, excluir
                </Button>
              </DialogFooter>
            </>
          ) : (
            <DialogFooter>
              <Button
                type="button"
                variant="ghost"
                onClick={() => setConfirmingDelete(true)}
                className="text-red-600 hover:text-red-600 sm:mr-auto"
              >
                <Trash2 size={16} />
                Excluir
              </Button>

              <Button type="button" variant="outline" onClick={onClose}>
                Cancelar
              </Button>

              <Button
                type="submit"
                disabled={isInvalid}
                className="bg-indigo-500 text-white hover:bg-indigo-600"
              >
                Confirmar alterações
              </Button>
            </DialogFooter>
          )}
        </form>
      </DialogContent>
    </Dialog>
  );
}
