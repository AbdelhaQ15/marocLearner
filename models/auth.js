const connection = require('../db/connection');


const newUser = async (firstname, lastname, email, password, role) => {
    const [data] = await connection.query(`
        INSERT INTO users (first_name, last_name, email, hash_password, role)
        VALUES (?, ?, ?, ?, ?);
        `, [firstname, lastname, email, password, role]);
    
    return data;
}

const saveRefreshToken = async (userId, refreshToken) => {
    const [data] = await connection.query(`
        UPDATE users
        SET
            token=?
        WHERE user_id=?
        `, [refreshToken, userId]);
    
    return data;
}

const removeRefreshToken = async (userId) => {
    const [data] = await connection.query(`
        UPDATE users 
        SET token = NULL 
        WHERE user_id = ?;
        `, [userId]);

    return data;
}

const checkEmail = async (email) => {
    const [data] = await connection.query(`
        SELECT *
        FROM users
        WHERE email=?
        `, [email]);
    
    return data;
}

module.exports = {
    newUser,
    checkEmail,
    saveRefreshToken,
    removeRefreshToken
}