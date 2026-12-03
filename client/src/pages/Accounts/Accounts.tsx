import CardContainer from "@/components/CardContainer";
import { Plus } from "lucide-react";
import AccountsSummary from "./components/AccountsSummary";
import AccountsList from "./components/AccountsList";
import { Button } from "@/components/ui/button";

export default function Accounts() {
    return (
        <>
            <header className="flex flex-col gap-1">
                <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">PATRIMÔNIO</h2>
                <span className="text-base font-semibold text-indigo-500">Contas</span>
                <p className="text-xs text-neutral-600">Acompanhe onde seu dinheiro está guardado.</p>
            </header>

            <Button className="bg-indigo-500 text-white text-xs font-semibold uppercase tracking-wider w-fit flex flex-row justify-center items-center" size={"sm"}>
                <Plus style={{width: "14px", height: "14px"}} />
                Nova conta
            </Button>

            <div className="flex flex-col gap-2">

                <CardContainer>
                    <AccountsSummary />
                </CardContainer>

                <CardContainer>
                    <AccountsList />
                </CardContainer>

            </div>
        </>
    )
}