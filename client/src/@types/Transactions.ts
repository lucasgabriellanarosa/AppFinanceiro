export type TransactionType = "income" | "expense" | "transaction" | "correction";

export interface TransactionInterface {
  id?: string;
  amount: number;
  description: string;
  date: Date;
  type: TransactionType;
  account: string;
  related_account: string | null;
  category: string | null;
}