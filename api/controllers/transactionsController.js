import { getAccountByID } from "../db/queries/accountsQueries.js";
import { getCategoryByID } from "../db/queries/categoriesQueries.js";
import {
  adjustAccountQuerie,
  deleteTransactionQuerie,
  getTransactionByID,
  insertTransaction,
  selectUserTransactionsQuerie,
  setTransactionQuerie,
} from "../db/queries/transactionsQueries.js";

const reverseTransaction = async (transaction) => {
  const amount = Number(transaction.amount);

  switch (transaction.type) {
    case "income":
      await adjustAccountQuerie(
        transaction.user_id,
        transaction.account_id,
        -amount,
      );
      break;

    case "expense":
      await adjustAccountQuerie(
        transaction.user_id,
        transaction.account_id,
        amount,
      );
      break;

    case "transaction":
      // Devolve o dinheiro à conta de origem
      await adjustAccountQuerie(
        transaction.user_id,
        transaction.account_id,
        amount,
      );

      // Retira o dinheiro da conta de destino
      await adjustAccountQuerie(
        transaction.user_id,
        transaction.related_account_id,
        -amount,
      );
      break;

    case "correction":
      await setAccountBalanceQuerie(
        transaction.user_id,
        transaction.account_id,
        transaction.previous_balance,
      );
      break;
  }
};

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
    amount: formData.amount,
    description: formData.description,
    date: formData.date,
    previous_balance: null,
  };

  // Get account_id
  try {
    const account = await getAccountByID(user.id, formData.account);

    queryData.account_id = account.id;

    if (formData.type === "correction") {
      queryData.previous_balance = account.balance;
    }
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
      const category = await getCategoryByID(user.id, formData.category);
      queryData.category_id = category.id;
    } catch (error) {
      console.log(error);
      return;
    }
  }

  // create transaction
  try {
    const transaction = await insertTransaction(queryData);

    switch (formData.type) {
      case "income":
        await adjustAccountQuerie(
          user.id,
          queryData.account_id,
          queryData.amount,
        );
        break;

      case "expense":
        await adjustAccountQuerie(
          user.id,
          queryData.account_id,
          -queryData.amount,
        );
        break;

      case "transaction":
        // Retira da conta de origem
        await adjustAccountQuerie(
          user.id,
          queryData.account_id,
          -queryData.amount,
        );

        // Adiciona na conta de destino
        await adjustAccountQuerie(
          user.id,
          queryData.related_account_id,
          queryData.amount,
        );
        break;

      case "correction":
        await setAccountBalanceQuerie(
          user.id,
          queryData.account_id,
          queryData.amount,
        );
        break;
    }

    res.status(201).json(transaction);
  } catch (error) {
    console.log(error);
    res.status(500).json(error);
  }
};

export const deleteTransaction = async (req, res) => {
  const user = req.user;
  const { transaction_id } = req.body;

  try {
    const transaction = await getTransactionByID(user.id, transaction_id);

    if (!transaction) {
      return res.status(404).json({
        message: "Movimentação não encontrada.",
      });
    }

    // Reverte o efeito no saldo
    await reverseTransaction(transaction);

    // Exclui a movimentação
    await deleteTransactionQuerie(transaction_id, user.id);

    res.status(200).json(transaction);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Erro ao excluir movimentação.",
    });
  }
};

export const editTransaction = async (req, res) => {
  const user = req.user;
  const formData = req.body;
  const type_id = res.locals.type_id;

  const queryData = {
    id: formData.id,
    user_id: user.id,
    account_id: "",
    category_id: null,
    related_account_id: null,
    type_id: type_id,
    amount: formData.amount,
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
      const category = await getCategoryByID(user.id, formData.category);
      queryData.category_id = category.id;
    } catch (error) {
      console.log(error);
      return;
    }
  }

  try {
    const transaction = await getTransactionByID(user.id, formData.id);

    if (!transaction) {
      return res.status(404).json({
        message: "Movimentação não encontrada.",
      });
    }

    const dif = transaction.amount - formData.amount;

    transaction.amount = dif;
    await reverseTransaction(transaction);

    const response = await setTransactionQuerie(queryData);
    res.status(200).json(response);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao editar transação." });
  }
};
