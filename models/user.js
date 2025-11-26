const connection = require('../db/connection');


const usersList = async () => {
    const [data] = await connection.query(`
        SELECT
            last_name,
            email,
            role
        FROM users
        `);
    return data;
}

const singleUser = async (userId) => {
    const [data] = await connection.query(`
        SELECT
            user_id,
            first_name,
            last_name,
            email,
            role
        FROM users
        WHERE user_id=?
        `, [userId]);
    
    return data;
}

const updateUser = async (firstname, lastname, email, userId) => {
    const [data] = await connection.query(`
        UPDATE users
        SET
            first_name=?,
            last_name=?,
            email=?
        WHERE user_id=?
        `, [firstname, lastname, email, userId]);

    return data;
}

const removeUser = async (userId) => {
    const [data] = await connection.query(`
        DELETE FROM users
        WHERE user_id=?
        `, [userId]);
    
    return data;
}

module.exports = {
    usersList,
    singleUser,
    updateUser,
    removeUser
}