import pool from "../pool.js";

async function selectAllCategories() {
    const { rows } = await pool.query(`
        SELECT
            c.id,
            c.name,
            c.user_id,
            c.type,
            COALESCE(SUM(t.amount), 0) / 100.0 AS amount
        FROM categories c
        LEFT JOIN transactions t ON t.category_id = c.id
        GROUP BY c.id
        ORDER BY c.name
    `);

    return rows.map((row) => ({
        ...row,
        amount: Number(row.amount),
    }));
}

async function createCategory() {
    const { rows } = await pool.query(`
        `)
}


export { selectAllCategories };