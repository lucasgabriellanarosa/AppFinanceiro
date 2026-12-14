import pool from "../pool.js";

async function getFinancialType(type) {
    const { rows } = await pool.query(`
        SELECT * FROM financial_type
        WHERE name = $1
    `, [type]);

    return rows[0];
}

export { getFinancialType };