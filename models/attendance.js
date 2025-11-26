const connection = require('../db/connection');


const updateAttendance = async (attendanceId, status) => {
    const [data] = await connection.query(`
        UPDATE attendance
        SET
            status=?
        WHERE attendance_id=?
        `, [status, attendanceId]);

    return data;
}


module.exports = {
    updateAttendance
}