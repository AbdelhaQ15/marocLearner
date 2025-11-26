const connection = require('../db/connection');


const addAnswer = async (attemptId, questionId, choiceId, shortanswer, isCorrect) => {
    const [data] = await connection.query(`
        INSERT INTO quiz_answers
        (attempt_id, question_id, choice_id, short_answer, is_correct)
        VALUES (?, ?, ?, ?, ?)
        `, [attemptId, questionId, choiceId, shortanswer, isCorrect]);

    return data;
}

const getResults = async (attemptId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM quiz_attempts
        WHERE attempt_id=?
        `, [attemptId]);

    return data;
}

module.exports = {
    addAnswer,
    getResults
}