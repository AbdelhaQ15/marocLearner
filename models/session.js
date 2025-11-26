const connection = require('../db/connection');


const recordAttendance = async (sessionId, enrollmentId, status) => {
    const [data] = await connection.query(`
        INSERT INTO attendance
        (enrollment_id, session_id, status)
        VALUES (?, ?, ?)
        `, [enrollmentId, sessionId, status]);

    return data;
}

const listAttendance = async (sessionId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM attendance
        WHERE session_id=?
        `, [sessionId]);

    return data;
}

module.exports = {
    recordAttendance,
    listAttendance
}