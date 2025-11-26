const connection = require('../db/connection');


const lessonList = async (subjectId, gradeId) => {
    const [data] = await connection.query(`
        SELECT
            title
        FROM lessons
        ORDER BY subject_id=?, grade_level_id=?
        `, [subjectId, gradeId]);

    return data;
}

const getLessonDetails = async (lessonId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM lessons
        WHERE lesson_id=?
        `, [lessonId]);

    return data;
}

const createLesson = async (subjectId, gradeId, title, description) => {
    const [data] = await connection.query(`
        INSERT INTO lessons
        (subject_id, grade_level_id, title, description)
        VALUES (?, ?, ?, ?)
        `, [subjectId, gradeId, title, description]);

    return data;
}

const putLesson = async (lessonId, subjectId, gradeId, title, description) => {
    const [data] = await connection.query(`
        UPDATE lessons
        SET
            subject_id=?,
            grade_level_id=?,
            title=?,
            description=?
        WHERE lesson_id=?
        `, [subjectId, gradeId, title, description, lessonId]);

    return data;
}

const delLesson = async (lessonId) => {
    const [data] = await connection.query(`
        DELETE FROM lessons
        WHERE lesson_id=?
        `, [lessonId]);

    return data;
}

const allLessonExercises = async (lessonId) => {
    const [data] = await connection.query(`
        SELECT *
        FROM exercises
        WHERE lesson_id=?
        `, [lessonId]);

    return data;
}

const createExercise = async (lessonId, prompt, difficuty, url) => {
    const [data] = await connection.query(`
        INSERT INTO exercises
        (lesson_id, prompt, difficulty, attachment_url)
        VALUES (?, ?, ?, ?, ?)
        `, [lessonId, prompt, difficuty, url]);

    return data;
}

const getQuizzes = async (lessonId) => {
    const [data] = await connection.query(`
        SELECT
            title,
            description
        FROM quizzes
        WHERE lesson_id=?
        `, [lessonId]);

    return data;
}

const addQuiz = async (lessonId, title, description) => {
    const [data] = await connection.query(`
        INSERT INTO quizzes
        (lesson_id, title, description)
        VALUES (?, ?, ?)
        `, [lessonId, title, description]);

    return data;
}

module.exports = {
    lessonList,
    getLessonDetails,
    createLesson,
    putLesson,
    delLesson,
    allLessonExercises,
    createExercise,
    getQuizzes,
    addQuiz
}