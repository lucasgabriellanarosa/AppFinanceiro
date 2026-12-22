import pool from "../pool.js";

async function selectUserAccountsQuerie(user_id) {
  const { rows } = await pool.query(`
    SELECT * FROM accounts
    WHERE user_id = '${user_id}'
    `);

  return rows;
}

async function getAccountByID(user_id, account) {
  const { rows } = await pool.query(`
    SELECT * FROM accounts
    WHERE user_id = '${user_id}' AND name = '${account}'
    `);

  return rows[0];
}

async function createAccountQuerie(formData) {
  const { rows } = await pool.query(
    `
        INSERT INTO accounts (user_id, name, balance)
        VALUES ($1, $2, $3)
        RETURNING *
    `,
    [formData.user_id, formData.name, formData.balance],
  );

  return rows[0];
}

async function editAccountQuerie(formData) {
  const { rows } = await pool.query(
    `
        UPDATE accounts
        SET name = $1, balance = $2
        WHERE id = $3 AND user_id = $4
        RETURNING *
    `,
    [formData.name, formData.balance, formData.id, formData.user_id],
  );

  return rows[0];
}

async function deleteAccountQuerie(account_id, user_id) {
  const { rows } = await pool.query(
    `
        DELETE FROM accounts
        WHERE id = $1 AND user_id = $2
        RETURNING *
    `,
    [account_id, user_id],
  );

  return rows[0];
}

export {
  selectUserAccountsQuerie,
  getAccountByID,
  createAccountQuerie,
  editAccountQuerie,
  deleteAccountQuerie,
};
