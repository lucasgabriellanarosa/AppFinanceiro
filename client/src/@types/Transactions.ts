export type TransactionType = "income" | "expense" | "transaction" | "correction";

export interface TransactionInterface {
    id: string;
    user_id: string;
    account_id: string;
    category_id: string;
    relatedAccount_id?: string;
    type_id: string;
    amount: number;
    description: string;
    date: Date;
}