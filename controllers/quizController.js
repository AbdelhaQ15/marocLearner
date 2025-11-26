const quiz = require('../models/quiz');
const { tryCatch } = require('../utils/tryCatch');


const getQuizDetails = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const oneQuiz = await quiz.Quizdetails(id);
    if(!oneQuiz)
        return next({ statusCode: 404, message: 'Quiz does not exist' });

    res.status(200).json({
        success: true,
        data: oneQuiz
    });
});

const updateQuiz = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { title, description } = req.body;
    const update = await quiz.putQuiz(id, title, description);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz successfully been updated'
    });
});

const deleteQuiz = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { lessonId, title, description } = req.body;
    const update = await quiz.putQuiz(id, lessonId, title, description);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Quiz successfully been updated'
    });
});

const addQuizQuestion = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { question, type, difficulty } = req.body;
    const add = await quiz.createQuestion(id, question, type, difficulty);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Quiz question successfully been created',
        data: add
    });
});

const startQuizAttempt = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { learnerId } = req.body;
    const add = await quiz.createAttempt(id, learnerId);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Quiz is started',
        data: add
    });
});

const getlearnerAttempts = tryCatch(async (req, res, next) => {
    const { id, learnerId } = req.params;
    const attempt = await quiz.getAttempt(id, learnerId);
    if(!attempt)
        return next({ statusCode: 404, message: 'Quiz attempt does not exist' });

    res.status(200).json({
        success: true,
        data: attempt
    });
});

module.exports = {
    getQuizDetails,
    updateQuiz,
    deleteQuiz,
    addQuizQuestion,
    startQuizAttempt,
    getlearnerAttempts
}