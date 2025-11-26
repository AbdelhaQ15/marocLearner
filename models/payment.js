const connection = require('../db/connection');


const paymentDetails = async (paymentId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM payments
        WHERE payment_id=?
        `, [paymentId]);

    return data;
}

const confirmedPayment = async (paymentId) => {
    const [data] = await connection.query(`
        UPDATE payments
        SET
            payment_status=?
        WHERE payment_id=?
        `, ['confirmed', paymentId]);

    return data;
}

const failedPayment = async (paymentId) => {
    const [data] = await connection.query(`
        UPDATE payments
        SET
            payment_status=?
        WHERE payment_id=?
        `, ['failed', paymentId]);
    
    return data;
}

const paymentList = async () => {
    const [data] = await connection.query(`
        SELECT *
        FROM payments
        ORDER BY payment_date DESC;
        `);

    return data;
}

module.exports = {
    paymentDetails,
    confirmedPayment,
    failedPayment,
    paymentList
}