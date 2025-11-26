const tutors = require('../models/tutor');
const { tryCatch } = require('../utils/tryCatch');



const CompleteTutorPro = tryCatch(async (req, res, next) => {
    const { id } = req.user;
    const { bio } = req.body;
    if(!req.files)
        return next();

    let diplomaPath;
    let photoPath;
    let videoPath;

    if(req.files.diploma)
        diplomaPath = req.files.diploma.path;
    if(req.files.personal-image)
        diplomaPath = req.files.personal-image.path;
    if(req.files.intro-video)
        diplomaPath = req.files.intro-video.path;
        
    //diplomaPath, photoPath, videoPath file Directory in Multer save
    //Didn't set up yet
    const tutor = await tutors.tutorProfile(id, bio, diplomaPath, photoPath, videoPath);
    if(!tutor)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Tutor profile successfully been completed'
    });
});

const getTutorPro = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const tutorUser = await tutors.getTutorProfile(id);
    if(!tutorUser)
        return next({ statusCode: 404, message: 'Tutor user does not exist' });

    res.status(200).json({
        success: true,
        tutor: tutorUser
    });
});

const putTutorPro = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { bio } = req.body;
    //diplomaPath, photoPath, videoPath multer file direction
    const update = await tutors.putTutor(id, bio, diplomaPath, photoPath, videoPath);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, could not update profile' });

    res.status(200).json({
        success: true,
        message: 'Tutor profile successfully updated'
    });
});

const addSubjects = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { subjectId } = req.body;
    const add = await tutors.addTutorSubjects(id, subjectId);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, Please try again later' });

    res.status(201).json({
        success: true,
        message: 'Subject has been added successfully to your profile'
    });
});

const removeSubjects = tryCatch(async (req, res, next) => {
    const { id, subjectId } = req.params;
    const remove = await tutors.removeTutorSubjects(id, subjectId);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Subject been deleted successfully'
    });
});

const addGradeLevel = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { gradeLevelId } = req.body;
    const add = await tutors.addTutorGradeLevel(id, gradeLevelId);
    if(!add)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'Grade level added successfully'
    });
});

const removeGradeLevel = tryCatch(async (req, res, next) => {
    const { id, gradeId } = req.params;
    const remove = await tutors.removeTutorGrade(id, gradeId);
    if(!remove)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'Grade level successfully been deleted'
    });
});

module.exports = {
    CompleteTutorPro,
    getTutorPro,
    putTutorPro,
    addSubjects,
    removeSubjects,
    addGradeLevel,
    removeGradeLevel
}