const connection = require('../db/connection');


const learnerProfile = async (learnerId, gradelevelId, needsTutor, preferredClass) => {
    const [data] = await connection.query(`
        INSERT INTO learner_profile
        (learner_id, grade_level_id, needs_tutor, preferred_class_type)
        VALUES (?, ?, ?, ?)
        `, [learnerId, gradelevelId, needsTutor, preferredClass]);

    return data;
}

const getLearnerProfile = async (learnerId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM learner_profile
        WHERE learner_id=?
        `, [learnerId]);

    return data;
}

const putLearner = async (learnerId, gradeLevelId, needsTutor, preferredClass) => {
    const [data] = await connection.query(`
        UPDATE learner_profile
        SET
            grade_level_id=?,
            needs_tutor=?,
            preferred_class_type=?,
        WHERE learner_id=?
        `, [gradeLevelId, needsTutor, preferredClass, learnerId]);
    
    return data;
}

const learnerSubjectIds = async (learnerId) => {
    const [data] = await connection.query(`
        SELECT 
            subject_id
        FROM learner_subjects
        WHERE learner_id=?
        `, [learnerId]);
    
    return data;
}

const getLearnerSubjects = async (learnerId) => {
    const subjectIds = learnerSubjectIds(learnerId);
    const [data] = await connection.query(`
        SELECT
            name
        FROM subjects
        WHERE subject_id IN (?)
        `, [subjectIds]);

    return data;
}



const addLearnerSubject = async (learnerId, subjectId) => {
    const [data] = await connection.query(`
        INSERT INTO learner_subjects
        (learner_id, subject_id)
        VALUES (?, ?)
        `, [learnerId, subjectId]);
    
    return data;
}

const removeLearnerSubject = async (learnerId, subjectId) => {
    const [data] = await connection.query(`
        DELETE FROM learner_subjects
        WHERE learner_id=?, subject_id
        `, [learnerId, subjectId]);
    
    return data;
}

const addGuardian = async (learnerId, name, relation, phone, email) => {
    const [data] = await connection.query(`
        INSERT INTO guardian_contacts
        (learner_id, name, relation, phone, email, preferred)
        VALUES (?, ?, ?, ?, ?, ?)
        `, [learnerId, name, relation, phone, email, 0]);

    return data;
}

const getGuardian = async (learnerId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM guardian_contacts
        WHERE learner_id=?
        `, [learnerId]);

    return data;
}

const updateGuardian = async (guardId, name, relation, phone, email) => {
    const [data] = await connection.query(`
        UPDATE guardian_contacts
        SET
            name=?,
            relation=?,
            phone=?,
            email=?,
        WHERE learner_id=?, guardian_id=?;
        `, [name, relation, phone, email, preferred, learnerId, guardId]);

    return data;
}

const removeGuardian = async (guardId) => {
    const [data] = await connection.query(`
        DELETE FROM guardian_contacts
        WHERE learner_id=?, guardian_id=?;
        `, [guardId]);

    return data;
}

const enrollmentCourses = async (learnerId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM enrollment
        WHERE learner_id=?
        `, [learnerId]);

    return data;
}

module.exports = {
    learnerProfile,
    getLearnerProfile,
    putLearner,
    getLearnerSubjects,
    addLearnerSubject,
    removeLearnerSubject,
    addGuardian,
    getGuardian,
    updateGuardian,
    removeGuardian,
    enrollmentCourses
}