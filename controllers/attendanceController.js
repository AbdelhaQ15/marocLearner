const attendance = require('../models/attendance');
const { tryCatch } = require('../utils/tryCatch');


const updateAttendance = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { status } = req.body;
    const update = await attendance.updateAttendance(id, status);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Attendance status successfully been updated'
    });
});

module.exports = {
    updateAttendance
}