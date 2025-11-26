const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { exerciseSchema, correctionSchema } = require('../validations/exerciseValidation');


//Controller
const exerciseController = require('../controllers/exerciseController');


//Update exercise only by admin
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(exerciseSchema),
    exerciseController.updateExercise);

//Delete exercise only by admin
router.delete('/:id',
    idParamValidator(paramSchema),
    exerciseController.removeExercise);

//Exercise corrections
//Add exercise correction by specific exercise ID only by admin
router.post('/:id/corrections',
    idParamValidator(paramSchema),
    bodyValidator(correctionSchema),
    exerciseController.addExCorrection);

//Get exercise correction by specific exercise ID
router.get('/:id/corrections',
    idParamValidator(paramSchema),
    exerciseController.getExCorrection);

//Delete exercise correction
router.delete('/corrections/:id',
    idParamValidator(paramSchema),
    exerciseController.deleteExCorrection);






module.exports = router;