const connection = require('../db/connection');


const removeAnnouncement = async (announcementId) => {
    const [data] = await connection.query(`
        DELETE FROM announcements
        WHERE announcement_id=?
        `, [announcementId]);

    return data;
}

module.exports = {
    removeAnnouncement
}