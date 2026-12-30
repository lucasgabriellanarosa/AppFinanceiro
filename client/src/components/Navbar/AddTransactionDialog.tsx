import { ChevronDownIcon, Plus } from "lucide-react";
import { useContext, useEffect, useState } from "react";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { UserDataContext } from "@/contexts/UserDataContext";
import { Label } from "../ui/label";
import type { Category } from "@/@types/Categories";
import type {
  TransactionInterface,
  TransactionType,
} from "@/@types/Transactions";
import {
  formatterBRLtoNumber,
  formatterToBRL,
  onChangeFormatterToBRL,
} from "@/utils/formatter";
import { Input } from "../ui/input";

export default function AddTransactionDialog() {
  const [open, setOpen] = useState(false);

  const { categories, accounts, createTransaction } =
    useContext(UserDataContext);

  const [filteredCategories, setFilteredCategories] = useState<Category[]>([]);

  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(formatterToBRL(0));
  const [date, setDate] = useState<Date>(new Date());
  const [type, setType] = useState<TransactionType>("expense");
  const [selectedAccount, setSelectedAccount] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedDestination, setSelectedDestination] = useState("");

  useEffect(() => {
    if (accounts.length > 0) {
      setSelectedAccount(accounts[0].name);
      setSelectedDestination(accounts[1]?.name ?? "");
    }
  }, [accounts]);

  useEffect(() => {
    const filter = categories.filter((cat) => cat.type === type);

    setFilteredCategories(filter);
    setSelectedCategory(filter[0]?.name ?? "");
  }, [type, categories]);

  const handleSubmit = async(e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    const formData: TransactionInterface = {
      account: selectedAccount,
      amount: formatterBRLtoNumber(amount),
      category: selectedCategory,
      date: date,
      description: description,
      related_account: selectedDestination,
      type: type,
    };

    await createTransaction(formData);
    setOpen(false);
  };
  

  if (categories.length === 0 || accounts.length === 0) return null;

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <button className="bg-indigo-500 p-2 text-white rounded-md md:w-full">
            <Plus size={16} className="md:hidden" />
            <span className="hidden md:block text-xs">
              + Adicionar Lançamento
            </span>
          </button>
        }
      />

      <DialogContent className="sm:max-w-sm">
        <form onSubmit={(e) => handleSubmit(e)}>
          <DialogHeader className="text-sm">
            <DialogTitle>Novo lançamento</DialogTitle>
            <DialogDescription className="text-xs">
              Registre uma movimentação no seu fluxo financeiro.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup className="gap-4">
            <Field className="flex flex-col gap-2">
              <Label
                htmlFor="transaction_description"
                className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
              >
                Descrição
              </Label>
              <Input
                id="transaction_description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                min={0}
                placeholder="Ex: Conta de luz"
              />
            </Field>

            <Field className="flex flex-col gap-2">
              <Label
                htmlFor="transaction_value"
                className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
              >
                Valor
              </Label>
              <Input
                id="transaction_value"
                value={amount}
                onChange={(e) => setAmount(onChangeFormatterToBRL(e))}
                min={0}
              />
            </Field>

            <Field>
              <div className="flex flex-col gap-2">
                <Label className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">
                  Tipo
                </Label>

                <div className="grid grid-cols-3 gap-2">
                  <Button
                    type="button"
                    variant={type === "expense" ? "default" : "outline"}
                    onClick={() => setType("expense")}
                    className={
                      type === "expense"
                        ? "bg-indigo-500 text-white hover:bg-indigo-600"
                        : ""
                    }
                  >
                    Despesa
                  </Button>

                  <Button
                    type="button"
                    variant={type === "income" ? "default" : "outline"}
                    onClick={() => setType("income")}
                    className={
                      type === "income"
                        ? "bg-indigo-500 text-white hover:bg-indigo-600"
                        : ""
                    }
                  >
                    Receita
                  </Button>

                  <Button
                    type="button"
                    variant={type === "transaction" ? "default" : "outline"}
                    onClick={() => setType("transaction")}
                    className={
                      type === "transaction"
                        ? "bg-indigo-500 text-white hover:bg-indigo-600"
                        : ""
                    }
                  >
                    Transação
                  </Button>
                </div>
              </div>
            </Field>

            <div className="grid grid-cols-2 gap-4">
              <Field className="gap-1">
                <FieldLabel
                  htmlFor="transaction_account"
                  className="text-[13px]"
                >
                  Conta
                </FieldLabel>

                <Select
                  value={selectedAccount}
                  onValueChange={(value) =>
                    setSelectedAccount(value ? value : "")
                  }
                  id="transaction_account"
                >
                  <SelectTrigger size="sm" className="text-xs">
                    <SelectValue placeholder="Selecione uma conta" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Contas</SelectLabel>

                      {accounts.map((account) => (
                        <SelectItem
                          key={account.id}
                          value={account.name}
                          className="text-xs"
                        >
                          {account.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </Field>

              {type === "transaction" ? (
                <Field className="gap-1">
                  <FieldLabel htmlFor="related_account" className="text-[13px]">
                    Conta de destino
                  </FieldLabel>

                  <Select
                    value={selectedDestination}
                    onValueChange={(value) =>
                      setSelectedDestination(value ? value : "")
                    }
                  >
                    <SelectTrigger size="sm" className="text-xs">
                      <SelectValue placeholder="Selecione" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Contas</SelectLabel>

                        {accounts.map((account) => (
                          <SelectItem
                            key={account.id}
                            value={account.name}
                            disabled={account.name === selectedAccount}
                            className="text-xs"
                          >
                            {account.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              ) : (
                <Field className="gap-1">
                  <FieldLabel
                    htmlFor="transaction_category"
                    className="text-[13px]"
                  >
                    Categoria
                  </FieldLabel>

                  <Select
                    value={selectedCategory}
                    onValueChange={(value) =>
                      setSelectedCategory(value ? value : "")
                    }
                    id="transaction_category"
                  >
                    <SelectTrigger size="sm" className="text-xs">
                      <SelectValue placeholder="Selecione uma categoria" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectGroup>
                        <SelectLabel>Categorias</SelectLabel>

                        {filteredCategories.map((category) => (
                          <SelectItem
                            key={category.id}
                            value={category.name}
                            className="text-xs"
                          >
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                </Field>
              )}
            </div>

            <Field className="gap-1">
              <FieldLabel htmlFor="date" className="text-[13px]">
                Data
              </FieldLabel>

              <Popover>
                <PopoverTrigger
                  render={
                    <Button
                      variant="outline"
                      data-empty={!date}
                      className="text-xs justify-between text-left font-normal data-[empty=true]:text-muted-foreground"
                    >
                      {date ? format(date, "PPP") : <span>Pick a date</span>}
                      <ChevronDownIcon data-icon="inline-end" />
                    </Button>
                  }
                />

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    required
                    selected={date}
                    onSelect={setDate}
                    defaultMonth={date}
                  />
                </PopoverContent>
              </Popover>
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose
              render={
                <Button variant="outline" size="sm" className="text-xs">
                  Cancelar
                </Button>
              }
            />

            <Button type="submit" size="sm" className="text-xs">
              Salvar Lançamento
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
