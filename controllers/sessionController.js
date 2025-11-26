const sessions = require('../models/session');
const { tryCatch } = require('../utils/tryCatch');


const recordAttendance = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { enrollmentId, status } = req.body;
    const record = await sessions.recordAttendance(id, enrollmentId, status);
    if(!record)
        return next({ statusCode: 400, message: 'Bad request, please try again' });

    res.status(201).json({
        success: true,
        message: 'Attendance been recorded successfully',
        data: record
    });
});

const listAttendance = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const list = await sessions.listAttendance(id);
    if(!list.length)
        return next({ statusCode: 404, message: 'Attendance list is empty' });

    res.status(200).json({
        sucess: true,
        attendanceLength: list.length,
        data: list
    });
});

module.exports = {
    recordAttendance,
    listAttendance
}