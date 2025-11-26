const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { learnerprofileSchema, addsubjectSchema,
    guardSchema
    } = require('../validations/learnerValidation');

//Controller
const learnerController = require('../controllers/learnerController');


//Complete learner profile details if user is registration
//Role is learner
router.post('/',
    bodyValidator(learnerprofileSchema),
    learnerController.CompleteLearnerPro);

//Get learner profile
router.get('/:id',
    idParamValidator(paramSchema),
    learnerController.getLearnerPro);

//Update learner profile
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(learnerprofileSchema),
    learnerController.putLearnerPro);

//Get learner subjects
router.get('/:id/subjects',
    idParamValidator(paramSchema),
    learnerController.getSubject);

//Add subject to learner profile
router.post('/:id/subjects',
    idParamValidator(paramSchema),
    bodyValidator(addsubjectSchema),
    learnerController.addSubject);

//Delete subject from learner profile
router.delete('/:id/subjects/:subjectId',
    idParamValidator(paramSchema),
    idParamValidator(addsubjectSchema),
    learnerController.deleteSubject);

//Add learner guardian contact to the profile as well it's a must
router.post('/:id/guardians',
    idParamValidator(paramSchema),
    bodyValidator(guardSchema),
    learnerController.addLearnerGuard);

//Get learner guardian contact list
router.get('/:id/guardians',
    idParamValidator(paramSchema),
    learnerController.getLearnerGuard);

//Update learner guardian contact
router.put('/guardians/:id',
    idParamValidator(paramSchema),
    bodyValidator(guardSchema),
    learnerController.putLearnerGuard);

//Delete learner guardian contact
router.delete('/guardians/:id',
    idParamValidator(paramSchema),
    learnerController.delLearnerGuardian);

//GET learner's enrollments
router.get('/:id/enrollments',
    idParamValidator(paramSchema),
    learnerController.learnerEnrollments);




module.exports = router