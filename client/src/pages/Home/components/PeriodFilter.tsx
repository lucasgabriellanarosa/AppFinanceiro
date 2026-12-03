import { useEffect, useState } from "react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function PeriodFilter() {
    const [periodo, setPeriodo] = useState<"mes" | "ano">("mes")

    // 2. Efeito colateral simulando a busca de dados sempre que o filtro muda
    useEffect(() => {
        console.log(`Buscando dados para o período: ${periodo}`)

        // Aqui você chamaria sua função de busca (ex: fetchDados(periodo))
        // Exemplo:
        // fetch(`/api/relatorio?tipo=${periodo}`)
        //   .then(res => res.json())
        //   .then(data => setDados(data))

    }, [periodo])

    return (
        <Tabs
            value={periodo}
            onValueChange={(value) => setPeriodo(value as "mes" | "ano")}
            className="w-36"
        >
            <TabsList className="grid w-full grid-cols-2 bg-white border border-slate-100 shadow-sm rounded-md shadow-slate-100 p-1">
                <TabsTrigger
                    value="mes"
                    className="rounded-md text-[11px] font-medium transition-all data-active:bg-indigo-500 data-active:text-white"
                >
                    Mês
                </TabsTrigger>
                <TabsTrigger
                    value="ano"
                    className="rounded-md text-[11px] font-medium transition-all data-active:bg-indigo-500 data-active:text-white"
                >
                    Ano
                </TabsTrigger>
            </TabsList>
        </Tabs>
    )
}
