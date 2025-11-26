const enrollments = require('../models/enrollment');
const { tryCatch } = require('../utils/tryCatch');


const updateStatus = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { enrollmentStatus } = req.body;
    const update = await enrollments.enrollmentStatus(id, enrollmentStatus);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Enrollment status been updated successfully'
    });
});

const createPayment = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { amount, paymentDate, paymentMethod } = req.body;
    const add = enrollments.addPayment(id, amount, paymentDate, paymentMethod);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Enrollment payment been created successfully',
        data: add
    });
});

const cancelEnrollment = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const cancel = await enrollments.cancelEnrollment(id);
    if(!cancel)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Enrollment has been cancelled successfully',
    });
});

const activeEnrollment = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const active = await enrollments.activeEnrollment(id);
    if(!active)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Enrollment is active, now you can access class',
    });
});



module.exports = {
    updateStatus,
    createPayment,
    cancelEnrollment,
    activeEnrollment
}