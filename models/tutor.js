const connection = require('../db/connection');


const tutorProfile = async (tutorId, bio, diplomaPath, photoPath, videoPath) => {
    const [data] = await connection.query(`
        INSERT INTO tutor_profile
        (tutor_id, bio, diploma_file_path, profile_photo_path,
        intro_video_path, approval_status)
        VALUES (?, ?, ?, ?, ?, ?)
        `, [tutorId, bio, diplomaPath, photoPath, videoPath, 'pending']);

    return data;
}

const getTutorProfile = async (tutorId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM tutor_profile
        WHERE tutor_id=?
        `, [tutorId]);

    return data;
}

const putTutor = async (tutorId, bio, diplomaPath, photoPath, videoPath) => {
    const [data] = await connection.query(`
        UPDATE tutor_profile
        SET
            bio=?,
            diploma_file_path=?,
            profile_photo_path=?,
            intro_video_path=?
        WHERE tutor_id=?
        `, [bio, diplomaPath, photoPath, videoPath, tutorId]);
    
    return data;
}

const addTutorSubjects = async (tutorId, subjectId) => {
    const [data] = await connection.query(`
        INSERT INTO tutor_subjects
        (tutor_id, subject_id)
        VALUES (?, ?)
        `, [tutorId, subjectId]);

    return data;
}

const removeTutorSubjects = async (tutorId, subjectId) => {
    const [data] = await connection.query(`
        DELETE FROM tutor_subjects
        WHERE tutor_id=?, subject_id=?
        `, [tutorId, subjectId]);

    return data;
}

const addTutorGradeLevel = async (tutorId, gradeLevelId) => {
    const [data] = await connection.query(`
        INSERT INTO tutor_grade_levels
        (tutor_id, grade_level_id)
        VALUES (?, ?)
        `, [tutorId, gradeLevelId]);

    return data;
}

const removeTutorGrade = async (tutorId, gradeId) => {
    const [data] = await connection.query(`
        DELETE FROM tutor_grade_levels
        WHERE tutor_id=?, grade_level_id=?
        `, [tutorId, gradeId]);

    return data;
}



module.exports = {
    tutorProfile,
    getTutorProfile,
    putTutor,
    addTutorSubjects,
    removeTutorSubjects,
    addTutorGradeLevel,
    removeTutorGrade
}
