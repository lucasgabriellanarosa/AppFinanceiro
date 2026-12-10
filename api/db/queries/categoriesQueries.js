import pool from "../pool.js";

async function selectAllCategories(user_id) {
  const { rows } = await pool.query(
    `
    SELECT 
    cat.id, cat.name, 
    financial_type.name as "type",
    COALESCE(SUM(transactions.amount), 0) / 100.0 AS amount
    FROM categories cat
    JOIN financial_type ON cat.type_id = financial_type.id 
    LEFT JOIN transactions ON cat.id = transactions.category_id
    WHERE cat.user_id = $1
    GROUP BY cat.id, financial_type.name
    ORDER BY cat.name;
    `,
    [user_id],
  );

  return rows.map((row) => ({
    ...row,
    amount: Number(row.amount),
  }));
}

async function createCategory() {
  const { rows } = await pool.query(`
        `);
}

export { selectAllCategories };
