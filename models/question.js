const connection = require('../db/connection');


const putQuestion = async (questionId, question, type, difficulty) => {
    const [data] = await connection.query(`
        UPDATE quiz_questions
        SET
            question_text=?,
            question_type=?,
            difficulty=?
        WHERE question_id=?
        `, [question, type, difficulty, questionId]);

    return data;
}

const removeQuestion = async (questionId) => {
    const [data] = await connection.query(`
        DELETE FROM quiz_questions
        WHERE question_id=?
        `, [questionId]);

    return data;
}

const createChoice = async (questionId, choice, isCorret) => {
    const [data] = await connection.query(`
        INSERT INTO quiz_choices
        (question_id, choice_text, is_correct)
        VALUES (?, ?, ?)
        `, [questionId, choice, isCorret]);
    
    return data;
}

module.exports = {
    putQuestion,
    removeQuestion,
    createChoice
}