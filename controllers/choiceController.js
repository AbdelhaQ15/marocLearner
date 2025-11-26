const choice = require('../models/choice');
const { tryCatch } = require('../utils/tryCatch');



const updateChoice = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { questionId, choices, isCorrect } = req.body;
    const update = choice.putChoice(id, questionId, choices, isCorrect);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz choice successfully been updated'
    });
});

const deleteChoice = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = choice.removeChoice(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz choice successfully been deleted'
    });
});

module.exports = {
    updateChoice,
    deleteChoice
}