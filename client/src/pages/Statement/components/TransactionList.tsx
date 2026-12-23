import {
  ArrowDownLeft,
  ArrowLeftRight,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import type {
  TransactionInterface,
  TransactionType,
} from "@/@types/Transactions";
import { formatterToBRL } from "@/utils/formatter";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface TypeStyle {
  icon: LucideIcon;
  badge: string;
  text: string;
  sign: string;
}

const typeStyles: Record<TransactionType, TypeStyle> = {
  income: {
    icon: ArrowDownLeft,
    badge: "text-teal-600 bg-teal-100",
    text: "text-teal-600",
    sign: "+",
  },
  expense: {
    icon: ArrowUpRight,
    badge: "text-red-600 bg-red-100",
    text: "text-red-600",
    sign: "-",
  },
  transaction: {
    icon: ArrowLeftRight,
    badge: "text-neutral-600 bg-neutral-100",
    text: "text-neutral-600",
    sign: "",
  },
  correction: {
    icon: ArrowLeftRight,
    badge: "text-neutral-600 bg-neutral-100",
    text: "text-neutral-600",
    sign: "",
  },
};

interface TransactionListProps {
  transactions: TransactionInterface[];
  onSelect: (transaction: TransactionInterface) => void;
}

export default function TransactionList({
  transactions,
  onSelect,
}: TransactionListProps) {

  return (
    <ul className="flex flex-col gap-3">
      {transactions.map((transaction, index) => {
        const { icon: Icon, badge, text, sign } = typeStyles[transaction.type];
        const isLast = index === transactions.length - 1;

        return (
          <li key={transaction.id} className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => onSelect(transaction)}
              className="flex w-full flex-row items-center justify-between gap-2 rounded-md text-left hover:bg-neutral-50"
            >
              <span className={`rounded-sm p-1.5 ${badge}`}>
                <Icon size={16} />
              </span>

              <div className="flex-1 tracking-wide">
                <h4 className="font-medium">{transaction.description}</h4>
                <p className="font-light text-[11px] text-neutral-500">
                  {format(transaction.date, "dd/MM/yyyy", { locale: ptBR })} -{" "}
                  {transaction.account}{" "}
                  {transaction.related_account
                    ? "para " + transaction.related_account
                    : ""}
                </p>
              </div>

              <span className={`font-medium ${text}`}>
                {sign} {formatterToBRL(transaction.amount)}
              </span>
            </button>

            {!isLast && <Separator />}
          </li>
        );
      })}
    </ul>
  );
}
