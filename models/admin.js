const connection = require('../db/connection');


const usersList = async () => {
    const [data] = await connection.query(`
        SELECT
            first_name,
            last_name,
            email
        FROM users
        `);

    return data;
}

const getPendingTutors = async () => {
    const  [data] = await connection.query(`
        SELECT *
        FROM tutor_profile
        WHERE approval_status=?
        `, ['pending']);

    return data;
}

const approveTutor = async (tutorId) => {
    const [data] = await connection.query(`
        UPDATE tutor_profile
        SET
            approval_status=?
        WHERE tutor_id=?
        `, ['approved', tutorId]);

    return data;
}

const rejectTutor = async (tutorId) => {
    const [data] = await connection.query(`
        UPDATE tutor_profile
        SET
            approval_status=?
        WHERE tutor_id=?
        `, ['rejected', tutorId]);

    return data;
}

const viewAllPayments = async () => {
    const [data] = await connection.query(`
        SELECT *
        FROM payments
        `);

    return data;
}

const removeUser = async (userId) => {
    const [data] = await connection.query(`
        DELETE FROM users
        WHERE user_id=?
        `, [userId]);

    return data;
}

const removeClass = async (classId) => {
    const [data] = await connection.query(`
        DELETE FROM classes
        WHERE class_id=?
        `, [classId]);

    return data;
}

module.exports = {
    usersList,
    getPendingTutors,
    approveTutor,
    rejectTutor,
    viewAllPayments,
    removeUser,
    removeClass
}