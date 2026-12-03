import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";

type TransactionType = "entrada" | "saida" | "transferencia";

interface Transaction {
    id: string;
    title: string;
    date: string;
    account: string;
    type: TransactionType;
    amount: string;
}

interface TypeStyle {
    icon: LucideIcon;
    badge: string;
    text: string;
    sign: string;
}

const transactions: Transaction[] = [
    { id: "1", title: "Salário – TechNorte", date: "10 Set", account: "Nubank Azul", type: "entrada", amount: "R$ 6.840,00" },
    { id: "2", title: "Aluguel – Rua das Acácias", date: "09 Set", account: "Itaú", type: "saida", amount: "R$ 1.450,00" },
    { id: "3", title: "Transferência para reserva", date: "08 Set", account: "Nubank → Itaú", type: "transferencia", amount: "R$ 500,00" },
    { id: "4", title: "Padaria Central", date: "07 Set", account: "Nubank Azul", type: "saida", amount: "R$ 84,20" },
    { id: "5", title: "Uber", date: "06 Set", account: "Itaú", type: "saida", amount: "R$ 32,50" },
    { id: "6", title: "Projeto freelance", date: "04 Set", account: "Itaú", type: "entrada", amount: "R$ 1.200,00" },
];

const typeStyles: Record<TransactionType, TypeStyle> = {
    entrada: { icon: ArrowDownLeft, badge: "text-teal-600 bg-teal-100", text: "text-teal-600", sign: "+" },
    saida: { icon: ArrowUpRight, badge: "text-red-600 bg-red-100", text: "text-red-600", sign: "-" },
    transferencia: { icon: ArrowLeftRight, badge: "text-neutral-600 bg-neutral-100", text: "text-neutral-600", sign: "" },
};

export default function TransactionList() {
    return (
        <ul className="flex flex-col gap-3">
            {transactions.map((transaction, index) => {
                const { icon: Icon, badge, text, sign } = typeStyles[transaction.type];
                const isLast = index === transactions.length - 1;

                return (
                    <li key={transaction.id} className="flex flex-col gap-3">

                        <div className="flex flex-row items-center justify-between gap-2">
                            <span className={`rounded-sm p-1.5 ${badge}`}>
                                <Icon size={16} />
                            </span>

                            <div className="flex-1 tracking-wide">
                                <h4 className="font-medium">{transaction.title}</h4>
                                <p className="font-light text-[11px] text-neutral-500">{transaction.date} - {transaction.account}</p>
                            </div>

                            <span className={`font-medium ${text}`}>{sign} {transaction.amount}</span>
                        </div>

                        {!isLast && <Separator />}

                    </li>
                );
            })}
        </ul>
    )
}