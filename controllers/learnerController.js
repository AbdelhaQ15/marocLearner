
const learners = require('../models/learner');
const { tryCatch } = require('../utils/tryCatch');


const CompleteLearnerPro = tryCatch(async (req, res, next) => {
    const { user_id } = req.user;
    const { gradeLevelId, needsTutor, preferredClass } = req.body;
    const learner = await learners.learnerProfile(user_id ,gradeLevelId, needsTutor, preferredClass);
    if(!learner.length)
        return next({ statusCode: 400, message: 'Bad request could not save info, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Successfully saved profile info'
    });
});

const getLearnerPro = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const learnerUser = await learners.getLearnerProfile(id);
    if(!learnerUser)
        return next({ statusCode: 404, message: 'Learner user does not exist' });

    res.status(200).json({
        success: true,
        learner: learnerUser
    });
});

const putLearnerPro = tryCatch(async (req, res, next) =>  {
    const { id } = req.params;
    const { gradeLevelId, needsTutor, preferredClass } = req.body;
    const update = await learners.putLearner(id, gradeLevelId, needsTutor, preferredClass);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, could not save, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Learner profile successfully updated'
    });
});

const getSubject = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const subjects = await learners.getLearnerSubjects(id);
    if(!subjects)
        return next({ statusCode: 404, message: 'No subjects do exist' });

    res.status(200).json({
        success: true,
        subjects: subjects
    });
});

const addSubject = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { subjectId } = req.body;
    const add = await learners.addLearnerSubject(id, subjectId);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again' });

    res.status(201).json({
        success: true,
        message: 'Subject been added to your profile'
    });
});

const deleteSubject = tryCatch(async (req, res, next) => {
    const { id, subjectId } = req.params;
    const remove = await learners.removeLearnerSubject(id, subjectId);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Subject deleted successfully in your profile'
    });
});

const addLearnerGuard = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { name, relation, phone, email } = req.body;
    const add = await learners.addGuardian(id, name, relation, phone, email);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Guardian contact added successfully',
        Guardian: add
    });
});

const getLearnerGuard = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const guardian = await learners.getGuardian(id);
    if(!guardian.length)
        return next({ statusCode: 404, message: 'Guardian contact does not exist' });

    res.status(200).json({
        success: true,
        data: guardian
    });
});

const putLearnerGuard = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { name, relation, phone, email } = req.body;
    const update = await learners.updateGuardian(id, name, relation, phone, email);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Guardian contact successfully updated'
    });
});

const delLearnerGuardian = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await learners.removeGuardian(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Guardian contact successfully deleted'
    });
});

const learnerEnrollments = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const getEnrollments = await learners.enrollmentCourses(id);
    if(!getEnrollments.length)
        return next({ statusCode: 404, message: 'You have not yet enrolled at any course' });

    res.status(200).json({
        success: true,
        enrollmentLength: getEnrollments.length,
        data: getEnrollments
    });
});

module.exports = {
    CompleteLearnerPro,
    getLearnerPro,
    putLearnerPro,
    getSubject,
    addSubject,
    deleteSubject,
    addLearnerGuard,
    getLearnerGuard,
    putLearnerGuard,
    delLearnerGuardian,
    learnerEnrollments
}