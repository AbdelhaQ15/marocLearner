const announcements = require('../models/announcement');
const { tryCatch } = require('../utils/tryCatch');


const removeAnnouncement = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await announcements.removeAnnouncement(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Announcement has been deleted successfully'
    });
})


module.exports = {
    removeAnnouncement
}