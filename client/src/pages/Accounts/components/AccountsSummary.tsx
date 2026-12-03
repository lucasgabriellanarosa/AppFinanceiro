interface AccountsSummaryProps {
    total?: string;
    accountsCount?: number;
}

export default function AccountsSummary({ total = "R$ 18.420,55", accountsCount = 3 }: AccountsSummaryProps) {
    return (
        <div className="flex flex-col gap-1">
            <h3 className="uppercase tracking-wider text-[11px] text-neutral-400 font-semibold">Total disponível</h3>
            <span className="text-2xl font-semibold text-neutral-800">{total}</span>
            <p className="text-xs text-neutral-500">Distribuído em {accountsCount} contas</p>
        </div>
    )
}