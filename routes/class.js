const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { classSchema } = require('../validations/classValidation');
const { sessionSchema } = require('../validations/sessionValidation');
const { reqEnrollSchema } = require('../validations/enrollmentValidation');
const { newAnnounSchema } = require('../validations/announcementValidation');

//Controller
const classController = require('../controllers/classController');


//List of classes filtered by subject and grade
router.get('/', classController.classList);

//Class details by id
router.get('/:id',
    idParamValidator(paramSchema),
    classController.classDetails);

//Create class only by tutor
router.post('/',
    bodyValidator(classSchema),
    classController.createClass);


//Update class only by tutor
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(classSchema),
    classController.updateClass);


//Cancel class and delete
router.delete('/:id',
    idParamValidator(paramSchema),
    classController.deleteClass);


//Sessions
//List of sessions for class
router.get('/:id/sessions',
    idParamValidator(paramSchema),
    classController.sessionsList);

//Create new session
router.post('/:id/sessions',
    idParamValidator(paramSchema),
    bodyValidator(sessionSchema),
    classController.createSession);


//Request enrollment to class (learner)
router.post('/:id/enroll',
    idParamValidator(paramSchema),
    bodyValidator(reqEnrollSchema),
    classController.requestEnrollment);


//List enrolled learners
router.get('/:id/enrollments',
    idParamValidator(paramSchema),
    classController.ListEnrolledLearners);


//Announcements
//Add announcements
router.post('/:id/announcements',
    bodyValidator(newAnnounSchema),
    classController.createAnnoncement);


//List class announcements
router.get('/:id/announcements',
    idParamValidator(paramSchema),
    classController.classAnnoncements);


module.exports = router;