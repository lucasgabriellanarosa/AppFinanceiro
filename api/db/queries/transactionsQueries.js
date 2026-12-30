import pool from "../pool.js";

export async function getTransactionByID(user_id, transaction_id) {
  const { rows } = await pool.query(
    `
      SELECT
        t.*,
        ft.name AS type
      FROM transactions t
      JOIN financial_type ft
        ON t.type_id = ft.id
      WHERE t.id = $1 AND t.user_id = $2
    `,
    [transaction_id, user_id],
  );

  return rows[0];
}

export async function selectUserTransactionsQuerie(user_id) {
  const { rows } = await pool.query(
    `
    SELECT
        t.id,
        ft.name AS type,
        t.description,
        t.date,
        a.name AS account,
        c.name AS category,
        t.amount AS amount,
        related_account.name AS related_account
    FROM transactions t
    JOIN financial_type ft
        ON t.type_id = ft.id
    JOIN accounts a
        ON t.account_id = a.id
    LEFT JOIN categories c
        ON t.category_id = c.id
    LEFT JOIN accounts related_account
        ON t.related_account_id = related_account.id
    WHERE t.user_id = $1
    ORDER BY t.date DESC;
    `,
    [user_id],
  );

  return rows.map((row) => ({
    ...row,
    amount: Number(row.amount),
  }));
}

export async function insertTransaction(queryData) {
  const { rows } = await pool.query(
    `
      INSERT INTO transactions 
      (user_id, account_id, category_id, related_account_id,
      type_id, amount, description, date, previous_balance)
      VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *
    `,
    [
      queryData.user_id,
      queryData.account_id,
      queryData.category_id,
      queryData.related_account_id,
      queryData.type_id,
      queryData.amount,
      queryData.description,
      queryData.date,
      queryData.previous_balance,
    ],
  );

  return rows[0];
}

export async function deleteTransactionQuerie(transaction_id, user_id) {
  const { rows } = await pool.query(
    `
        DELETE FROM transactions
        WHERE id = $1 AND user_id = $2
        RETURNING *
    `,
    [transaction_id, user_id],
  );

  return rows[0];
}

export async function setTransactionQuerie(queryData) {
  const { rows } = await pool.query(
    `
        UPDATE transactions
        SET account_id = $1, 
        category_id = $2, 
        related_account_id = $3,
        type_id = $4, 
        amount = $5, 
        description = $6, 
        date = $7
        WHERE id = $8 AND user_id = $9
        RETURNING *
    `
    ,
    [
      queryData.account_id,
      queryData.category_id,
      queryData.related_account_id,
      queryData.type_id,
      queryData.amount,
      queryData.description,
      queryData.date,
      queryData.id,
      queryData.user_id,
    ],
  );

  return rows[0];
}

export async function adjustAccountQuerie(user_id, account_id, amount) {
    const { rows } = await pool.query(
    `
        UPDATE accounts
        SET balance = balance + $1
        WHERE id = $2 AND user_id = $3
        RETURNING *
    `
    ,
    [
      amount, account_id, user_id
    ],
  );

  return rows[0];
}