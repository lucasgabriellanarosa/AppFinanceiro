import { createAccountQuerie, selectUserAccountsQuerie } from "../db/queries/accountsQueries.js";

async function getUserAccounts(req, res) {
  const user = req.user;

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  try {
    const accounts = await selectUserAccountsQuerie(user.id);

    res.json(accounts);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Erro ao buscar contas bancárias do usuário." });
  }
}

async function createAccount(req, res) {
  const user = req.user;
  const formData = req.body;

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  try {
    const queryData = {
      user_id: user.id,
      name: formData.name,
      initial_balance: formData.initial_balance * 100
    }

    const account = await createAccountQuerie(queryData);
    res.json(account)
  } catch (error) {
    console.log(error)
    res
      .status(500)
      .json({ message: "Erro ao criar nova conta bancária." });
  }
}

export { getUserAccounts, createAccount };
