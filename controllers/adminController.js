const admins = require('../models/admin');
const tryCatch = require('../utils/tryCatch');


const usersList = tryCatch(async (req, res, next) => {
    const allUsers = await admins.usersList();
    if(!allUsers.length)
        return next({ statusCode: 404, message: 'No user exists' });

    res.status(200).json({
        success: true,
        userLength: allUsers.length,
        data: allUsers
    });
});

const getPendingTutors = tryCatch(async (req, res, next) => {
    const pendingTutors = await admins.getPendingTutors();
    if(!pendingTutors.length)
        return next({ statusCode: 404, message: 'No pending tutors is available at the moment' });

    res.status(200).json({
        success: true,
        pendingLength: pendingTutors,
        data: pendingTutors
    });
});

const approveTutor = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const approve = await admins.approveTutor(id);
    if(!approve)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Tutor been accepted successfully'
    });
});

const rejectTutor = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const reject = await admins.rejectTutor(id);
    if(!reject)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Tutor been rejected successfully'
    });
});

const viewAllPayments = tryCatch(async (req, res, next) => {
    const allPayments = await admins.viewAllPayments();
    if(!allPayments.length)
        return next({ statusCode: 404, message: 'No payment has been made yet' });

    res.status(200).json({
        success: true,
        paymentLength: allPayments.length,
        data: allPayments
    });
});

const removeUser = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await admins.removeUser(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'User been deleted successfully'
    });
});

const removeClass = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await admins.removeClass(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Class been deleted successfully'
    });
});

module.exports = {
    usersList,
    getPendingTutors,
    approveTutor,
    rejectTutor,
    viewAllPayments,
    removeUser,
    removeClass
}