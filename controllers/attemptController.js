const attempt = require('../models/attempt');
const { tryCatch } = require('../utils/tryCatch');



const submitAnswers = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { questionId, choiceId, shortAnswer, isCorrect } =req.body;
    const add = await attempt.addAnswer(id, questionId, choiceId, shortAnswer, isCorrect);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Answer for question has submitted successfully',
        data: add
    });
});

const attemptResults = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const getattempt = await attempt.getResults(id);
    if(!getattempt)
        return next({ statusCode: 404, message: 'Results does not exist' });

    res.status(200).json({
        success: true,
        data: getattempt
    });
});

module.exports = {
    submitAnswers,
    attemptResults
}