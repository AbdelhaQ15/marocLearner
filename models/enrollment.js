const connection = require('../db/connection');


const enrollmentStatus = async (enrollmentId, enrollmentStatus) => {
    const [data] = await connection.query(`
        UPDATE enrollments
        SET
            enrollments_status=?
        WHERE enrollment_id=?
        `, [enrollmentStatus, enrollmentId]);

    return data;
}

const addPayment = async (enrollmentId, amount, paymentDate, paymentMethod) => {
    const [data] = await connection.query(`
        INSERT INTO payments
        (enrollment_id, amount, payment_date, payment_method)
        VALUES (?, ?, ?, ?, ?)
        `, [enrollmentId, amount, paymentDate, paymentMethod]);

    
    return data;
}

const cancelEnrollment = async (enrollmentId) => {
    const [data] = await connection.query(`
        UPDATE enrollment
        SET
            enrollment_status=?
        WHERE enrollment_id=?
        `, ['cancelled', enrollmentId]);

    return data;
}

const activeEnrollment = async (enrollmentId) => {
    const [data] = await connection.query(`
        UPDATE enrollment
        SET
            enrollment_status=?
        WHERE enrollment_id=?
        `, ['active', enrollmentId]);

    return data;
}



module.exports = {
    enrollmentStatus,
    addPayment,
    cancelEnrollment,
    activeEnrollment
}