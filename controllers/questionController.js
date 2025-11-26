const question = require('../models/question');
const { tryCatch } = require('../utils/tryCatch');



const updateQuestion = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { questions, type, difficulty } = req.body;
    const update = await question.putQuestion(id, questions, type, difficulty);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz question successfully been updated'
    });
});

const deleteQuestion = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await question.removeQuestion(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz question successfully been deleted'
    });
});

const addChoice = tryCatch(async (req, res, next) => {
    const  { id } = req.params;
    const { choice, isCorrect } = req.body;
    const add = await question.createChoice(id, choice, isCorrect);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz choice successfully been added'
    });
});

module.exports = {
    updateQuestion,
    deleteQuestion,
    addChoice
}