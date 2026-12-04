import { MoreVertical } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { formatterToBRL } from "@/utils/formatter";
import type { AccountInterface } from "@/@types/Accounts";

export default function AccountsList({
  accounts,
}: {
  accounts: AccountInterface[];
}) {

  return (
    <ul className="flex flex-col gap-3">
      {accounts.map((account, index) => {
        const isLast = index === accounts.length - 1;

        return (
          <li key={account.id} className="flex flex-col gap-3">
            <div className="flex flex-row items-center justify-between gap-2">
              <div className="flex-1 tracking-wide">
                <h4 className="font-medium">{account.name}</h4>
                <p className="font-light text-[11px] text-neutral-500">
                  {account.description} · {account.percentage}% do total
                </p>
              </div>

              <span className="font-medium">
                {formatterToBRL(account.balance)}
              </span>

              <button className="text-neutral-400">
                <MoreVertical size={16} />
              </button>
            </div>

            {!isLast && <Separator />}
          </li>
        );
      })}
    </ul>
  );
}
