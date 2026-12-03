export type CategoryType = "despesa" | "receita";

export interface Category {
    id: string;
    name: string;
    amount: number;
    type: CategoryType;
}

export const formatBRL = (value: number) =>
    (value ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });