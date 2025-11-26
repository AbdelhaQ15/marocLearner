const connection = require('../db/connection');



const userNotifications = async (userId) => {
    const [data] = await connection.query(`
        SELECT
            title
        FROM notifications
        WHERE user_id=?
        `, [userId]);

    return data;
}

const markRead = async (notificationId) => {
    const [data] = await connection.query(`
        UPDATE notifications
        SET
            is_read=?
        WHERE notification_id=?
        `, ['true' ,notificationId]);

    return data;
}

const removeNotification = async (notificationId) => {
    const [data] = await connection.query(`
        DELETE FROM notifications
        WHERE notifcation_id=?
        `, [notificationId]);

    return data;
}

module.exports = {
    userNotifications,
    markRead,
    removeNotification
}