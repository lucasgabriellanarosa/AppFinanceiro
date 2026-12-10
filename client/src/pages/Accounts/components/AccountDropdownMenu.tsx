import { MoreVertical, Pencil, Trash } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import type { AccountInterface } from "@/@types/Accounts";
import { formatterBRLtoNumber, formatterToBRL } from "@/utils/formatter";
import axios from "axios";

type Mode = "edit" | "delete";

export default function AccountDropdownMenu({
  account,
  handleGetUserAccounts,
}: {
  account: AccountInterface;
  handleGetUserAccounts: () => Promise<void>;
}) {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<Mode>("edit");
  const [isLoading, setIsLoading] = useState(false);

  const [name, setName] = useState(account.name);
  const [balance, setBalance] = useState(formatterToBRL(account.balance));

  const isEdit = mode === "edit";

  const openDialog = (m: Mode) => {
    setMode(m);
    setName(account.name);
    setBalance(formatterToBRL(account.balance));
    setOpen(true);
  };

  const handleBalanceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "");
    setBalance(formatterToBRL(Number(digits || 0)));
  };

  const handleEditAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setIsLoading(true);

      await axios.put(
        `${import.meta.env.VITE_API_URL}/accounts/edit/${account.id}`,
        { name, balance: formatterBRLtoNumber(balance) },
        { withCredentials: true },
      );

      setOpen(false);
      handleGetUserAccounts();
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      setIsLoading(true);

      await axios.post(
        `${import.meta.env.VITE_API_URL}/accounts/delete/${account.id}`, {},
        { withCredentials: true }
      );

      setOpen(false);
      handleGetUserAccounts();
    } catch (error) {
      console.error(error);
      // mostre um toast/erro para o usuário
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <button className="text-neutral-400">
              <MoreVertical size={16} />
            </button>
          }
        />
        <DropdownMenuContent>
          <DropdownMenuItem onClick={() => openDialog("edit")}>
            <Pencil />
            Edit
          </DropdownMenuItem>

          <DropdownMenuItem
            variant="destructive"
            onClick={() => openDialog("delete")}
          >
            <Trash />
            Delete
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-sm">
          <form
            onSubmit={isEdit ? handleEditAccount : handleDeleteAccount}
            className="grid gap-4"
          >
            <DialogHeader>
              <DialogTitle>
                {isEdit
                  ? "Edite as informações de sua conta bancária"
                  : "Tem certeza que deseja deletar essa conta?"}
              </DialogTitle>
              <DialogDescription>
                {isEdit
                  ? "Faça suas alterações e clique em salvar!"
                  : "Todos os registros relacionados à essa conta serão apagados. Essa ação não poderá ser desfeita."}
              </DialogDescription>
            </DialogHeader>

            {isEdit && (
              <FieldGroup>
                <Field>
                  <Label htmlFor="account_name">Conta</Label>
                  <Input
                    id="account_name"
                    name="name"
                    maxLength={24}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </Field>

                <Field>
                  <Label htmlFor="account_balance">Valor Atual</Label>
                  <Input
                    id="account_balance"
                    name="balance"
                    inputMode="numeric"
                    value={balance}
                    onChange={handleBalanceChange}
                  />
                </Field>
              </FieldGroup>
            )}

            <DialogFooter>
              <DialogClose
                render={
                  <Button type="button" variant="outline">
                    Cancelar
                  </Button>
                }
              />
              <Button
                type="submit"
                variant={isEdit ? "default" : "destructive"}
                disabled={isLoading}
              >
                {
                isEdit
                    ? "Salvar Alterações"
                    : "Deletar Conta"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
