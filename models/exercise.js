const connection = require('../db/connection');


const updateEx = async (exerciseId, lessonId, prompt, difficulty, url) => {
    const [data] = await connection.query(`
        UPDATE exercises
        SET
            lesson_id=?,
            prompt=?,
            difficulty=?,
            attachment_url=?
        WHERE exercise_id=?
        `, [lessonId, prompt, difficulty, url, exerciseId]);

    return data;
}

const removeEx = async (exerciseId) => {
    const [data] = await connection.query(`
        DELETE FROM exercises
        WHERE exercise_id=?
        `, [exerciseId]);

    return data;
}

const createCorrection = async (exerciseId, tutorId, correction) => {
    const [data] = await connection.query(`
        INSERT INTO exercise_corrections
        (exercise_id, tutor_id, correction)
        VALUES (?, ?, ?)
        `, [exerciseId, tutorId, correction]);

    return data;
}

const exCorrection = async (exerciseId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM exercise_corrections
        WHERE exercise_id=?
        `, [exerciseId]);

    return data;
}

const delCorrection = async (correctionId) => {
    const [data] = await connection.query(`
        DELETE FROM exercise_corrections
        WHERE correction_id=?
        `, [correctionId]);

    return data;
}

module.exports = {
    updateEx,
    removeEx,
    createCorrection,
    exCorrection,
    delCorrection
}