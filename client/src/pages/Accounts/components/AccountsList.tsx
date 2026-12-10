import { formatterToBRL } from "@/utils/formatter";
import type { AccountInterface } from "@/@types/Accounts";
import CardContainer from "@/components/CardContainer";
import AccountDropdownMenu from "./AccountDropdownMenu";

export default function AccountsList({
  accounts,
 handleGetUserAccounts
}: {
  accounts: AccountInterface[],
  handleGetUserAccounts: () => Promise<void>
}) {
  return (
    <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-4">
      {accounts.map((account) => {

        return (
          <CardContainer key={account.id}>
            <div className="flex flex-row w-full items-center justify-between tracking-wide">
              <h4 className="font-light text-xs">{account.name}</h4>
              <AccountDropdownMenu account={account} handleGetUserAccounts={handleGetUserAccounts}/>
            </div>

            <span className="text-sm font-semibold">
              {formatterToBRL(account.balance)}
            </span>
          </CardContainer>
        );
      })}
    </ul>
  );
}
