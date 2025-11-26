const notifications = require('../models/notification');
const { tryCatch } = require('../utils/tryCatch');


const userNotifications = tryCatch(async (req, res, next) => {
    const { id } = req.user;
    const allNotifications = await notifications.userNotifications(id);
    if(!allNotifications.length)
        return next({ statusCode: 404, message: 'No notification exist yet' });

    res.status(200).json({
        success: true,
        notificationLength: allNotifications.length,
        data: allNotifications
    });
});

const markRead = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const read = await notifications.markRead(id);
    if(!read)
        return next({ statusCode: 400, message: 'Bad request, could not mark as read' });

    res.status(200).json({
        success: true,
        message: 'Notification marked as read successfully'
    });
});

const removeNotification = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await notifications.removeNotification(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, could not mark as read' });

    res.status(200).json({
        success: true,
        message: 'Notification has been deleted successfully'
    });
});

module.exports = {
    userNotifications,
    markRead,
    removeNotification
}