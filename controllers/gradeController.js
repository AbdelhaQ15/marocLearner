const grade = require('../models/gradlevel');
const { tryCatch } = require('../utils/tryCatch');



const getGrade = tryCatch(async (req, res, next) => {
    const grades = await grade.gradeList();
    if(!grades.length)
        return next({ statusCode: 404, message: 'No grade level exist yet' });

    res.status(200).json({
        success: true,
        data: grades
    });
});

const addGrade = tryCatch(async (req, res, next) => {
    const { name, stage, description } = req.body;
    const add = await grade.insertGrade(name, stage, description);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Grade successfully been added',
        data: add
    });
});

const putGrade = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { name, stage, description } = req.body;
    const update = await grade.updateGrade(id, name, stage, description);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Grade successfully been updated'
    });
});

const deleteGrade = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await grade.removeGrade(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Grade successfully been deleted'
    });
});

module.exports = {
    getGrade,
    addGrade,
    putGrade,
    deleteGrade
}