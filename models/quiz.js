const connection = require('../db/connection');


const Quizdetails = async (quizId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM quizzes
        WHERE quiz_id=?
        `, [quizId]);

    return data;
}

const putQuiz = async (title, description) => {
    const [data] = await connection.query(`
        UPDATE quizzes
        SET
            title=?,
            description=?
        WHERE quiz_id=?
        `, [title, description, quizId]);

    return data;
}

const removeQuiz = async (quizId) => {
    const [data] = await connection.query(`
        DELETE FROM quizzes
        WHERE quiz_id=?
        `, [quizId]);

    return data;
}

const createQuestion = async (quizId, question, type, difficulty) => {
    const [data] = await connection.query(`
        INSERT INTO quiz_questions
        (quiz_id, question_text, question_type, difficulty)
        VALUES (?, ?, ?, ?)
        `, [quizId, question, type, difficulty]);

    return data;
}

const createAttempt = async (quizId, learnerId) => {
    const [data] = await connection.query(`
        INSERT INTO quiz_attempts
        (quiz_id, learner_id)
        VALUES (?, ?)
        `, [quizId, learnerId]);

    return data;
}

const getAttempt = async (quizId, learnerId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM quiz_attempts
        WHERE quiz_id=?, learner_id=?
        `, [quizId, learnerId]);

    return data;
}

module.exports = {
    Quizdetails,
    putQuiz,
    removeQuiz,
    createQuestion,
    createAttempt,
    getAttempt
}