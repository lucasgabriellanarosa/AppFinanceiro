import CardContainer from "@/components/CardContainer";
import PeriodFilter from "./components/PeriodFilter";
import { ArrowDownLeft, ArrowLeftRight, ArrowUpRight, BanknoteArrowDown, BanknoteArrowUp, PiggyBank } from "lucide-react";
import { ExpenseChart } from "./components/ExpensesChart";
import { Separator } from "@/components/ui/separator";

export default function Home() {
    return (
        <>

            <header className="flex flex-col gap-1">
                <h2 className="uppercase tracking-wider text-[11px] text-neutral-400 font-bold">RESUMO</h2>
                <span className="text-base font-semibold text-indigo-500">Boa tarde, Lucas</span>
                <p className="text-xs text-neutral-600">Seu dinheiro está organizado. Veja o que mudou neste período.</p>
            </header>

            <PeriodFilter />

            <div className="flex flex-col gap-2">

                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">

                    <CardContainer className="flex-row items-center justify-start gap-2 text-indigo-500">
                        <span className="bg-indigo-100 p-1.5 rounded-md">
                            <PiggyBank />
                        </span>
                        <div className="flex flex-col gap-1">
                            <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Saldo Total</h3>
                            <span className="text-base font-semibold">R$ 18.420,55</span>
                        </div>
                    </CardContainer>

                    <div className="grid grid-cols-2 gap-2">
                        <CardContainer className="text-teal-600">
                            <div className="flex flex-row items-center justify-between">
                                <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Entradas</h3>
                                <BanknoteArrowDown size={20} />
                            </div>

                            <span className="text-base font-semibold">R$ 8.040,00</span>
                        </CardContainer>

                        <CardContainer className="text-red-400">
                            <div className="flex flex-row items-center justify-between">
                                <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Saídas</h3>
                                <BanknoteArrowUp size={20} />
                            </div>

                            <span className="text-base font-semibold">R$ 4.120,30</span>
                        </CardContainer>

                    </div>
                    
                </div>

                <div className="grid grid-cols-1 gap-2 md:grid-cols-2">

                    <CardContainer>
                        <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Despesas por categoria</h3>
                        <ExpenseChart />
                    </CardContainer>

                    <CardContainer className="gap-4">
                        <div className="flex flex-row items-center justify-between">
                            <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Movimentações recentes</h3>
                            <a href="#" className="uppercase tracking-wider text-[11px] text-indigo-500 font-semibold">Ver Todas</a>
                        </div>

                        <ul className="flex flex-col gap-3">

                            <li className="flex flex-row items-center justify-between gap-2">
                                <span className="text-red-600 bg-red-100 rounded-sm p-1.5">
                                    <ArrowUpRight size={16} />
                                </span>

                                <div className="flex-1 tracking-wide ">
                                    <h4 className="font-medium">Aluguel</h4>
                                    <p className="font-light text-[11px]">10 Set - Nubank</p>
                                </div>

                                <span className="text-red-600 font-medium">- R$ 6.840,00</span>
                            </li>

                            <Separator />

                            <li className="flex flex-row items-center justify-between gap-2">
                                <span className="text-neutral-600 bg-neutral-100 rounded-sm p-1.5">
                                    <ArrowLeftRight size={16} />
                                </span>

                                <div className="flex-1 tracking-wide ">
                                    <h4 className="font-medium">Transferência de reserva</h4>
                                    <p className="font-light text-[11px]">10 Set - Itaú</p>
                                </div>

                                <span className="text-neutral-600 font-medium">+ R$ 6.840,00</span>
                            </li>

                            <Separator />

                            <li className="flex flex-row items-center justify-between gap-2">
                                <span className="text-teal-600 bg-teal-100 rounded-sm p-1.5">
                                    <ArrowDownLeft size={16} />
                                </span>

                                <div className="flex-1 tracking-wide ">
                                    <h4 className="font-medium">Salário</h4>
                                    <p className="font-light text-[11px]">10 Set - Nubank</p>
                                </div>

                                <span className="text-teal-600 font-medium">+ R$ 6.840,00</span>
                            </li>

                        </ul>
                    </CardContainer>
                </div>

            </div>
        </>
    )
}
