import pool from "../pool.js";

async function createNewUser(formData) {
    const { rows } = await pool.query(`
        INSERT INTO users (username, email, cpf, password) 
        VALUES ($1, $2, $3, $4) 
        RETURNING *
    `, [formData.name, formData.email, formData.cpf, formData.password]);

    return rows[0];
}

async function getUser(email) {

    const {rows} = await pool.query(`
    SELECT * FROM users
    WHERE email = '${email}'
    `);

    return rows[0];
}

export { createNewUser, getUser };