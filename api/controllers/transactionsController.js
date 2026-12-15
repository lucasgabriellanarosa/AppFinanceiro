import { selectUserTransactionsQuerie } from "../db/queries/transactionsQueries.js";

export const getAllTransactions = async (req, res) => {
  const user = req.user;
  
  try {
    const transactions = await selectUserTransactionsQuerie(user.id);
    console.log(transactions);
  } catch (error) {
    console.log(error)
    res.status(500).json(error)
  }

};

export const createTransaction = async (req, res) => {
    console.log("creating...");
}