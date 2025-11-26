const payments = require('../models/payment');
const { tryCatch } = require('../utils/tryCatch');


const paymentDetails = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const getPayment = await payments.paymentDetails(id);
    if(getPayment)
        return next({ statusCode: 404, message: 'Payment does not exist' });

    res.status(200).json({
        success: true,
        data: getPayment
    });
});

const confirmedPayments = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const patch = await payments.confirmedPayment(id);
    if(patch)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Payment has been confirmed successfully',
    });
});

const failedPayment = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const failed = await payments.failedPayment(id);
    if(failed)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Payment has been failed',
    });
});

const paymentList = tryCatch(async (req, res, next) => {
    const allPayments = await payments.paymentList();
    if(allPayments.length)
        return next({ statusCode: 404, message: 'No payments has been made yet' });

    res.status(200).json({
        success: true,
        paymentsLength: allPayments.length,
        data: allPayments
    });
});

module.exports = {
    paymentDetails,
    confirmedPayments,
    failedPayment,
    paymentList
}