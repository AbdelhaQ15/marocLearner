const exercise = require('../models/exercise');
const { tryCatch } = require('../utils/tryCatch');


const updateExercise = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { lessonId, prompt, difficulty, url } = req.body;
    const update = await exercise.updateEx(id, lessonId, prompt, difficulty, url);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Exercise successfully been updated'
    });
});

const removeExercise = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await exercise.removeEx(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Exercise successfully been deleted'
    });
});

const addExCorrection = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { tutorId, correction } = req.body;
    const add = await exercise.createCorrection(id, tutorId, correction);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Exercise correction successfully been added',
        data: add
    });
});

const getExCorrection = tryCatch(async (req, res, next) => {
    const  { id } = req.params;
    const correction = await exercise.exCorrection(id);
    if(!correction)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        data: correction
    });
});

const deleteExCorrection = tryCatch(async (req, res, next) => {
    const  { id } = req.params;
    const remove = await exercise.delCorrection(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Exercise correction successfully been deleted'
    });
});

module.exports = {
    updateExercise,
    removeExercise,
    addExCorrection,
    getExCorrection,
    deleteExCorrection
}