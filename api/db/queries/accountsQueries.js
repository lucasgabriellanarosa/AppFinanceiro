import pool from "../pool.js";

async function selectUserAccountsQuerie(user_id) {

    const {rows} = await pool.query(`
    SELECT * FROM accounts
    WHERE user_id = '${user_id}'
    `);

    return rows;
}


async function createAccountQuerie(formData) {

    const {rows} = await pool.query(`
        INSERT INTO accounts (user_id, name, initial_balance, balance)
        VALUES ($1, $2, $3, $4)
        RETURNING *
    `, [formData.user_id, formData.name, formData.initial_balance, formData.initial_balance]);

    return rows[0];
}

export { selectUserAccountsQuerie, createAccountQuerie };