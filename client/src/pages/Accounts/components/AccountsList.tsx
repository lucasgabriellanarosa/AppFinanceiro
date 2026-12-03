import { CreditCard, Landmark, MoreVertical, Wallet, type LucideIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";

interface Account {
    id: string;
    name: string;
    description: string;
    percentage: number;
    balance: string;
    icon: LucideIcon;
}

const accounts: Account[] = [
    { id: "1", name: "Nubank", description: "Conta digital", percentage: 53, balance: "R$ 9.840,55", icon: CreditCard },
    { id: "2", name: "Itaú", description: "Conta corrente", percentage: 40, balance: "R$ 7.380,00", icon: Landmark },
    { id: "3", name: "Carteira", description: "Dinheiro", percentage: 7, balance: "R$ 1.200,00", icon: Wallet },
];

export default function AccountsList() {
    return (
        <ul className="flex flex-col gap-3">
            {accounts.map((account, index) => {
                const Icon = account.icon;
                const isLast = index === accounts.length - 1;

                return (
                    <li key={account.id} className="flex flex-col gap-3">

                        <div className="flex flex-row items-center justify-between gap-2">
                            <span className="text-indigo-600 bg-indigo-100 rounded-sm p-1.5">
                                <Icon size={16} />
                            </span>

                            <div className="flex-1 tracking-wide">
                                <h4 className="font-medium">{account.name}</h4>
                                <p className="font-light text-[11px] text-neutral-500">{account.description} · {account.percentage}% do total</p>
                            </div>

                            <span className="font-medium">{account.balance}</span>

                            <button className="text-neutral-400">
                                <MoreVertical size={16} />
                            </button>
                        </div>

                        {!isLast && <Separator />}

                    </li>
                );
            })}
        </ul>
    )
}