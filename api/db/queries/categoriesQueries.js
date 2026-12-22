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

async function getCategoryByID(user_id, category) {
  const { rows } = await pool.query(`
    SELECT * FROM categories
    WHERE user_id = '${user_id}' AND name = '${category}'
    `);

  return rows[0];
}

async function insertCategorieQuerie(formData) {
  const { rows } = await pool.query(
    `
        INSERT INTO categories (user_id, name, type_id)
        VALUES ($1, $2, $3)
        RETURNING *
    `,
    [formData.user_id, formData.name, formData.type_id],
  );

  return rows[0];
}

async function setCategorieQuerie(user_id, category) {
  const { rows } = await pool.query(
    `
        UPDATE categories
        SET name = $1
        WHERE id = $2 AND user_id = $3
        RETURNING *
    `,
    [category.name, category.id, user_id],
  );

  return rows[0];
}

async function deleteCategorieQuerie(category_id, user_id) {
  const { rows } = await pool.query(
    `
        DELETE FROM categories
        WHERE id = $1 AND user_id = $2
        RETURNING *
    `,
    [category_id, user_id],
  );

  return rows[0];
}


export { selectAllCategories, getCategoryByID, insertCategorieQuerie, setCategorieQuerie, deleteCategorieQuerie };
