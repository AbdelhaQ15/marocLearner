const connection = require('../db/connection');
const { put } = require('../routes/class');



const getClasses = async (subjectId, gradeId) => {
    const [data] = await connection.query(`
        SELECT
            title,
            price_per_month
        FROM classes
        ORDER BY subject_id=?, grade_level_id
        `, [subjectId, gradeId]);

    return data;
}

const oneClass = async (classId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM classes
        WHERE class_id=?
        `, [classId]);

    return data;
}

const addClass = async (tutorId, subjectId, gradeId, title, desc, price,
                maxStudents, scheduleDay, scheduleTime) => {
    const [data] = await connection.query(`
        INSERT INTO classes
        (tutor_id, subject_id, grade_level_id, title, description,
        price_per_month, max_students, schedule_day, schedule_time,
        status)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `, [tutorId, subjectId, gradeId, title, desc, price,
                maxStudents, scheduleDay, scheduleTime, 'active']);

    return data;
}

const putClass = async (classId, subjectId, gradeId, title, desc, price,
                maxStudents, scheduleDay, scheduleTime) => {
    const [data] = await connection.query(`
        UPDATE classes
        SET
            subject_id=?,
            grade_level_id=?,
            title=?,
            description=?,
            price_per_month=?,
            max_students=?,
            schedule_day=?,
            schedule_time=?
        WHERE class_id=?
        `, [subjectId, gradeId, title, desc, price,
            maxStudents, scheduleDay, scheduleTime, classId]);

    return data;
}

const removeClass = async (classId) => {
    const [data] = await connection.query(`
        DELETE FROM classes
        WHERE class_id=?
        `, [classId]);

    return data;
}

const getSessions = async (classId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM sessions
        WHERE class_id=?
        `, [classId]);

    return data;
}

const addSession = async (classId, tutorId, roomCode, startTime, endTime) => {
    const [data] = await connection.query(`
        INSERT INTO sessions
        (class_id, tutor_id, room_code, start_time, end_time)
        VALUES (?, ?, ?, ?, ?)
        `, [classId, tutorId, roomCode, startTime, endTime]);

    return data;
}

const createEnrollment = async (classId, learnerId) => {
    const [data] = await connection.query(`
        INSERT INTO enrollments
        (class_id, learner_id, enrollment_status)
        VALUES (?, ?, ?)
        `, [classId, learnerId, 'pending_payment']);

    return data;
}

const enrolledLearners = async (classId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM enrollments
        WHERE class_id=?
        `, [classId]);

    return data;
}

const createAnnoncement = async (classId, tutorId, content) => {
    const [data] = await connection.query(`
        INSERT INTO announcements
        (class_id, tutor_id, content)
        VALUES (?, ?, ?)
        `, [classId, tutorId, content]);

    return data;
}

const classAnnoncements = async (classId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM announcements
        WHERE class_id=?
        `, [classId]);

    return data;
}



module.exports = {
    getClasses,
    oneClass,
    addClass,
    putClass,
    removeClass,
    getSessions,
    addSession,
    createEnrollment,
    enrolledLearners,
    createAnnoncement,
    classAnnoncements,
    
}