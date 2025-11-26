const subjects = require('../models/subject');
const { tryCatch } = require('../utils/tryCatch');



const getSubjects = tryCatch(async (req, res, next) => {
    const allSubjects = await subjects.subjectList();
    if(!allSubjects.length)
        return next({ statusCode: 404, message: 'No subject are existed yet' });

    res.status(200).json({
        success: true,
        subjectLength: allSubjects.length,
        data: allSubjects
    });
});

const addSubject = tryCatch(async (req, res, next) => {
    const { name, description } = req.body;
    const add = await subjects.insertSubject(name, description);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Subject has been added successfully',
    });
});

const updateSubject = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { name, description } = req.body;
    const update = await subjects.putSubject(id, name, description);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Subject has successfully been updated'
    });
});

const deleteSubject = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await subjects.delSubject(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Subject successfully been deleted'
    });
});

module.exports = {
    getSubjects,
    addSubject,
    updateSubject,
    deleteSubject
}