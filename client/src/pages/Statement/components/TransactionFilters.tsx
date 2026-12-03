import { ChevronDown, Search, SlidersHorizontal } from "lucide-react";

export default function TransactionFilters() {
    return (
        <div className="flex flex-col gap-2">

            <div className="relative">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
                <input
                    type="text"
                    placeholder="Pesquisar movimentação"
                    className="w-full rounded-md bg-white border border-neutral-200 py-2.5 pl-9 pr-3 text-xs text-neutral-600 placeholder:text-neutral-400 outline-none focus:border-indigo-400"
                />
            </div>

            <div className="relative">
                <select
                    defaultValue="todos"
                    className="w-full appearance-none rounded-md bg-white border border-neutral-200 py-2.5 px-3 text-xs text-neutral-600 outline-none focus:border-indigo-400"
                >
                    <option value="todos">Todos os tipos</option>
                    <option value="entrada">Entradas</option>
                    <option value="saida">Saídas</option>
                    <option value="transferencia">Transferências</option>
                </select>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none" />
            </div>

            <button className="flex flex-row items-center justify-center gap-2 rounded-md bg-white border border-neutral-200 py-2.5 px-3 text-xs text-neutral-600 font-medium">
                <SlidersHorizontal size={14} />
                Mais filtros
            </button>

        </div>
    )
}