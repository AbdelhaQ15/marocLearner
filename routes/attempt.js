const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { answersSchema } = require('../validations/submitAnswers');

//Controller
const attemptController = require('../controllers/attemptController');


//Submit answer for each question saperately
router.post('/:id/answers',
    idParamValidator(paramSchema),
    bodyValidator(answersSchema),
    attemptController.submitAnswers);

//Get attempt results
router.get('/:id',
    idParamValidator(paramSchema),
    attemptController.attemptResults);


module.exports = router;