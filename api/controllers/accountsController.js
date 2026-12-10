import {
  createAccountQuerie,
  deleteAccountQuerie,
  editAccountQuerie,
  selectUserAccountsQuerie,
} from "../db/queries/accountsQueries.js";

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
      balance: formData.balance * 100,
    };

    const account = await createAccountQuerie(queryData);
    res.json(account);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao criar nova conta bancária." });
  }
}

async function editAccount(req, res) {
  const user = req.user;
  const { id } = req.params;
  const formData = req.body;

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  if (!formData.name || isNaN(Number(formData.balance))) {
    return res.status(400).json({ message: "Dados inválidos." });
  }

  try {
    const queryData = {
      id,
      user_id: user.id,
      name: formData.name,
      balance: Math.round(formData.balance * 100),
    };

    const account = await editAccountQuerie(queryData);

    if (!account) {
      return res
        .status(404)
        .json({ message: "Conta bancária não encontrada." });
    }

    res.json(account);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao editar conta bancária." });
  }
}

async function deleteAccount(req, res) {
  const user = req.user;
  const { id } = req.params;

  if (!user) {
    return res.status(401).json({ message: "Usuário não autorizado." });
  }

  try {
    const account = await deleteAccountQuerie(id, user.id);

    if (!account) {
      return res
        .status(404)
        .json({ message: "Conta bancária não encontrada." });
    }

    res.json(account);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Erro ao deletar conta bancária." });
  }
}

export { getUserAccounts, createAccount, editAccount, deleteAccount };
