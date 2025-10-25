import pool from "../config/db.js";

//create user function
export const createUser = async (FirstName, LastName, Email, hashedPassword, Role) => {
    const user = await pool.query(
        'INSERT INTO users (first_name, last_name, email, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *',
        [FirstName, LastName, Email, hashedPassword, Role]
    );
    return user.rows[0];
}

//find user by email function
export const findUserByEmail = async (Email) => {
    try {
        const findUser = await pool.query('SELECT * FROM users WHERE email = $1', [Email]);
        const user = findUser.rows[0];
        return user;
    }
    catch (err) {
        console.error(err);
        throw err;
    }
} 

export const findUserById = async (id) => {
    try {
        const findUser = await pool.query('SELECT * FROM users WHERE id = $1', [id]);
        const user = findUser.rows[0];
        return user;
    }       
    catch (err) {
        console.error(err);
        throw err;
    }
}