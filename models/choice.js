const connection = require('../db/connection');


const putChoice = async (choiceId, questionId, choice, isCorrect) => {
    const [data] = await connection.query(`
        UPDATE quiz_choices
        SET
            question_id=?,
            choice_text=?,
            is_correct=?
        WHERE choice_id=?
        `, [questionId, choice, isCorrect, choiceId]);

    return data;
}

const removeChoice = async (choiceId) => {
    const [data] = await connection.query(`
        DELETE FROM quiz_choices
        WHERE choice_id=?
        `, [choiceId]);

    return data;
}

module.exports = {
    putChoice,
    removeChoice
}