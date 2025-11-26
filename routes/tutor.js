const express = require('express');
const router = express.Router();

const multer = require('multer');

const fileFilter = (req, file, cb) => {

    const imageTypes = ['image/jpeg', 'images/png'];
    const videoType = ['video/mp4'];
    
    if(imageTypes.includes(file.mimetype)) {
        if(file.size > 1 * 1024 * 1024) 
            return cb(new Error('Image size should not exceed 1MB'), false);
        cb(null, true)
    }
    else if(videoType.mimetype === 'video/mp4') {
        if(file.size > 10 * 1024 * 1024)
            return cb(new Error('Video size should not exceed 10MB'), false);
        cb(null, true)
    }
    else {
        cb(new Error('Invalid file type'), false);
    }
}

const upload = multer({ 
    dest: 'uploads/',
    fileFilter: fileFilter
});



//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { tutorprofileSchema, subjectSchema,
        gradelevelSchema
 } = require('../validations/tutorValidation');


//Controller
const tutorController = require('../controllers/tutorController');


//Get tutor profile details
router.get('/:id',
    idParamValidator(paramSchema),
    tutorController.getTutorPro);

//Update tutor profile
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(tutorprofileSchema),
    tutorController.putTutorPro);

//Complete tutor profile but only if the user registration first step
//Role is tutor
router.post('/',
    idParamValidator(paramSchema),
    bodyValidator(tutorprofileSchema),
    upload.fields([
        { name: 'diploma', maxCount: 1 },
        { name: 'personalimage', maxCount: 1 },
        { name: 'introvideo', maxCount: 1 }       
    ]),
    tutorController.CompleteTutorPro);

//Add subject to tutor profile
router.post('/:id/subjects',
    idParamValidator(paramSchema),
    bodyValidator(subjectSchema),
    tutorController.addSubjects);

//Delete subject from tutor profile
router.delete('/:id/subjects/:subjectId',
    idParamValidator(paramSchema),
    idParamValidator(subjectSchema),
    tutorController.removeSubjects);

//Add grade level to tutor profile
router.post('/:id/grade_levels',
    idParamValidator(paramSchema),
    bodyValidator(gradelevelSchema),
    tutorController.addGradeLevel);

//Delete grade level from tutor profile
router.delete('/:id/grade_levels/:gradeLevelId',
    idParamValidator(paramSchema),
    idParamValidator(gradelevelSchema),
    tutorController.removeGradeLevel);



module.exports = router