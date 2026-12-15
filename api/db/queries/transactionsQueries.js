import pool from "../pool.js";

export async function selectUserTransactionsQuerie(user_id) {
    const { rows } = await pool.query(`
        SELECT * FROM transactions
        WHERE user_id = $1
    `, [user_id]);

    return rows[0];
}