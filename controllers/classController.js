const classes = require('../models/class');
const { tryCatch } = require('../utils/tryCatch');


const classList = tryCatch(async (req, res, next) => {
    const { subjectId, gradeId } = req.body;
    const allClasses = await classes.getClasses(subjectId, gradeId);
    if(!allClasses.length)
        return next({ statusCode: 404, message: 'No class were found by subject and grad you selected' });

    res.status(200).json({
        success: true,
        classLength: allClasses.length,
        data: allClasses
    });
});

const classDetails = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const oneClass = await classes.oneClass(id);
    if(!oneClass)
        return next({ statusCode: 404, message: 'Class does not exist' });

    res.status(200).json({
        success: true,
        data: oneClass
    });
});

const createClass = tryCatch(async (req, res, next) => {
    const { tutorId, subjectId, gradeId, title,
            desc, price, maxStudents, scheduleDay,
            scheduleTime } = req.body;
    const newClass = await classes.addClass(tutorId, subjectId, gradeId,
        title, desc, price, maxStudents, scheduleDay,
            scheduleTime);
        if(!newClass)
            return next({ statusCode: 400, message: 'Bad request, please again later' });

        res.status(201).json({
            success: true,
            message: 'Class been created successfully',
            data: newClass
        });
});

const updateClass = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { subjectId, gradeId, title, desc, price,
                maxStudents, scheduleDay, scheduleTime } = req.body;
    
    const update = await classes.putClass(id, subjectId, gradeId, title,
        desc, price, maxStudents, scheduleDay, scheduleTime);
    
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please again later' });

    res.status(201).json({
        success: true,
        message: 'Class been updated successfully',
        data: update
    });
});

const deleteClass = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const remove = await classes.removeClass(id);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please again later' });

    res.status(201).json({
        success: true,
        message: 'Class been deleted successfully',
        data: remove
    });
});

//Sessions for each class
const sessionsList = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const classSessions = await classes.getSessions(id);
    if(!classSessions.length)
        return next({ statusCode: 404, message: 'No sessions were found by class you selected' });

    res.status(200).json({
        success: true,
        classLength: classSessions.length,
        data: classSessions
    });
});

const createSession = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { tutorId, roomCode, startTime, endTime } = req.body;
    const add = await classes.addSession(id, tutorId, roomCode, startTime, endTime);
    if(!add)
            return next({ statusCode: 400, message: 'Bad request, please again later' });

        res.status(201).json({
            success: true,
            message: 'Session been created successfully',
            data: add
        });
});

const requestEnrollment = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { learnerId } = req.user;
    const enroll = await classes.createEnrollment(id, learnerId);
    if(!add)
            return next({ statusCode: 400, message: 'Bad request, please again later' });

    res.status(201).json({
        success: true,
        message: 'Enrollment creates successfully but still pending due to payment confirmation after',
        data: enroll
    });
});

const ListEnrolledLearners = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const getLearnersClass = await classes.enrolledLearners(id);
    if(!getLearnersClass.length)
        return next({ statusCode: 404, message: 'No learner has enrolled to this class yet' });

    res.status(200).json({
        success: true,
        learnerLength: getLearnersClass.length,
        data: getLearnersClass
    });
});

const createAnnoncement = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { user_id } = req.user;
    const { content } = req.body;
    const create = await classes.createAnnoncement(id, user_id, content);
    if(!create)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Announment been created and sent successfully to learners',
        data: create
    });
});

const classAnnoncements = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const getClassAnnouncements = await classes.classAnnoncements(id);
    if(getClassAnnouncements.length)
        return next({ statusCode: 404, message: 'No announcements has been made in class' });

    res.status(200).json({
        success: true,
        announcemetLength: getClassAnnouncements.length,
        data: getClassAnnouncements
    });
});


module.exports = {
    classList,
    classDetails,
    createClass,
    updateClass,
    deleteClass,
    sessionsList,
    createSession,
    requestEnrollment,
    ListEnrolledLearners,
    createAnnoncement,
    classAnnoncements,
}