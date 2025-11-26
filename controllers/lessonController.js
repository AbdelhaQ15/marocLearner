const lesson = require('../models/lesson');
const { tryCatch } = require('../utils/tryCatch');

//Filter by subject + grade
const getAllLessons = tryCatch(async (req, res, next) => {
    const { id, gradeId } = req.params;
    const lessons = await lesson.lessonList(id, gradeId);
    if(!lessons.length)
        return next({ statusCode: 404, message: 'No lessons were found' });

    res.status(200).json({
        success: true,
        data: lessons
    });
});

const getOneLesson = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const oneLesson = await lesson.getLessonDetails(id);
    if(!oneLesson.length)
        return next({ statusCode: 404, message : 'Lesson does not exist' });

    res.status(200).json({
        success: true,
        data: oneLesson
    });
});

const addLesson = tryCatch(async (req, res, next) => {
    const oneLesson = await lesson.createLesson(subjectId, gradeId, title, description);
    if(!oneLesson.length)
        return next({ statusCode: 404, message : 'Lesson does not exist' });

    res.status(200).json({
        success: true,
        data: oneLesson
    });
});

const updateLesson = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { subjectId, gradeId, title, description } = req.body;
    const update = await lesson.putLesson(id, subjectId, gradeId, title, description);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Lesson successfully been updated'
    });
});

const deleteLesson = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await lesson.delLesson(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Lesson successfully been deleted'
    });
});

const getLessonExercises = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const exercises = await lesson.allLessonExercises(id);
    if(!exercises.length)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        data: exercises
    });
});

const addExercise = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { prompt, difficulty, url } = req.body;
    const newExercise = await lesson.createExercise(id, prompt, difficulty, url);
    if(!newExercise)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Exercise added successfully',
        data: newExercise
    });
});

const quizzesLesson = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const quizzes = await lesson.getQuizzes(id);
    if(!quizzes.length)
        return next({ statusCode: 404, message: 'No quizzes found in this lesson' });

    res.status(200).json({
        success: true,
        data: quizzes
    });
});

const createQuiz = tryCatch(async () => {
    const { id } = req.params;
    const { title, description } = req.body;
    const newQuiz = await lesson.addQuiz(id, title, description);
    if(!newQuiz)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Quiz has successfully been added',
        data: newQuiz
    });
});

module.exports = {
    getAllLessons,
    getOneLesson,
    addLesson,
    updateLesson,
    deleteLesson,
    getLessonExercises,
    addExercise,
    quizzesLesson,
    createQuiz
}