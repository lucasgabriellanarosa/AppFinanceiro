import CardContainer from "@/components/CardContainer";
import { Plus } from "lucide-react";
import AccountsSummary from "./components/AccountsSummary";
import AccountsList from "./components/AccountsList";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import axios from "axios";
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
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import type { AccountInterface } from "@/@types/Accounts";

import AccountsFilter, {
  type OrderByOption,
} from "./components/AccountsFilter";
import { formatterBRLtoNumber, formatterToBRL } from "@/utils/formatter";

export default function Accounts() {
  const [accounts, setAccounts] = useState<AccountInterface[]>([]);
  const [orderBy, setOrderBy] = useState<OrderByOption>("name-asc");

  const [accountName, setAccountName] = useState("");
  const [accountBalance, setAccountBalance] = useState(formatterToBRL(0));

  const [open, setOpen] = useState(false);

  const handleBalanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    setAccountBalance(formatterToBRL(Number(digits || 0)));
  };

  const handleGetUserAccounts = async () => {
    const res = await axios.get(`${import.meta.env.VITE_API_URL}/accounts`, {
      withCredentials: true,
    });

    setAccounts(res.data);
  };

  const handleCreateAccount = async (e: React.SubmitEvent<HTMLFormElement>) => {
    const formData = {
      name: accountName,
      balance: formatterBRLtoNumber(accountBalance),
    };

    e.preventDefault();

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

      setOpen(false);
      setAccountName("");
      setAccountBalance(formatterToBRL(0));
      handleGetUserAccounts();
    } catch (error) {
      console.log(error);
      return;
    }
  };

  const calcTotalBalance = () => {
    return accounts.reduce(
      (total, account) => total + Number(account.balance),
      0,
    );
  };

  const sortedAccounts = [...accounts].sort((a, b) => {
    switch (orderBy) {
      case "name-asc":
        return a.name.localeCompare(b.name, "pt-BR");
      case "name-desc":
        return b.name.localeCompare(a.name, "pt-BR");
      case "balance-asc":
        return Number(a.balance) - Number(b.balance);
      case "balance-desc":
        return Number(b.balance) - Number(a.balance);
      default:
        return 0;
    }
  });

  useEffect(() => {
    handleGetUserAccounts();
  }, []);

  return (
    <>
      <header className="flex flex-col gap-1">
        <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">
          PATRIMÔNIO
        </h2>
        <span className="text-base font-semibold text-indigo-500">Contas</span>
        <p className="text-xs text-neutral-600">
          Acompanhe onde seu dinheiro está guardado.
        </p>
      </header>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger
          render={
            <Button
              className="bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider w-fit flex flex-row justify-center items-center"
              size={"sm"}
            >
              <Plus style={{ width: "14px", height: "14px" }} />
              Nova conta
            </Button>
          }
        />
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Cadastrar Conta Bancária</DialogTitle>
            <DialogDescription>
              Cadastre suas contas em aplicativos de bancos e suas reservas em
              dinheiro físico!
            </DialogDescription>
          </DialogHeader>
          <form
            onSubmit={(e) => handleCreateAccount(e)}
            className="flex flex-col gap-4"
          >
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="account-name"
                className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
              >
                Nome da Conta
              </Label>
              <Input
                id="account-name"
                value={accountName}
                onChange={(event) => setAccountName(event.target.value)}
                placeholder="Ex: Nubank, Sicoob, Itaú..."
                autoFocus
              />
            </div>

            <div className="flex flex-col gap-2">
              <Label
                htmlFor="account-balance"
                className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold"
              >
                Saldo
              </Label>
              <Input
                id="account-balance"
                value={accountBalance}
                onChange={handleBalanceChange}
                min={0}
              />
            </div>
            <DialogFooter>
              <DialogClose render={<Button variant="outline">Cancel</Button>} />
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <div className="flex flex-col gap-2">
        {accounts.length == 0 ? (
          <h1>Nenhuma conta adicionada.</h1>
        ) : (
          <div className="flex flex-col gap-4">
            <CardContainer>
              <AccountsSummary
                total={calcTotalBalance()}
                accountsCount={accounts.length}
              />
            </CardContainer>

            <AccountsFilter value={orderBy} onChange={setOrderBy} />

            <AccountsList
              accounts={sortedAccounts}
              handleGetUserAccounts={handleGetUserAccounts}
            />
          </div>
        )}
      </div>
    </>
  );
}
