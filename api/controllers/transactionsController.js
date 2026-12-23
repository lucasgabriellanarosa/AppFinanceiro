import { getAccountByID } from "../db/queries/accountsQueries.js";
import { getCategoryByID } from "../db/queries/categoriesQueries.js";
import {
  deleteTransactionQuerie,
  insertTransaction,
  selectUserTransactionsQuerie,
} from "../db/queries/transactionsQueries.js";

export const getAllTransactions = async (req, res) => {
  const user = req.user;

  try {
    const transactions = await selectUserTransactionsQuerie(user.id);

    res.status(200).json(transactions);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

export const createTransaction = async (req, res) => {
  const user = req.user;
  const formData = req.body;
  const type_id = res.locals.type_id;

  const queryData = {
    user_id: user.id,
    account_id: "",
    category_id: null,
    related_account_id: null,
    type_id: type_id,
    amount: formData.amount * 100,
    description: formData.description,
    date: formData.date,
  };

  // Get account_id
  try {
    const account = await getAccountByID(user.id, formData.account);
    queryData.account_id = account.id;
  } catch (error) {
    console.log(error);
    return;
  }

  // Get related_account_id if it is a transfer
  if (formData.type === "transaction") {
    try {
      const related_account = await getAccountByID(
        user.id,
        formData.related_account,
      );
      queryData.related_account_id = related_account.id;
    } catch (error) {
      console.log(error);
      return;
    }
  }

  // Get category_id if it is a expense or a income
  if (formData.type === "expense" || formData.type === "income") {
    try {
      const category = await getCategoryByID(
        user.id,
        formData.category,
      );
      queryData.category_id = category.id;
    } catch (error) {
      console.log(error);
      return;
    }
  }

  // create transaction
  try {
    const transaction = await insertTransaction(queryData);

    res.status(201).json(transaction)
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

export async function deleteTransaction(req, res) {
  const user = req.user;
  const formData = req.body;
  
  try {
    const transaction = await deleteTransactionQuerie(formData.transaction_id, user.id);
    res.status(201).json(transaction);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao deletar transação." });
  }
}