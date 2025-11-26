const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { quizSchema, questionSchema, learnerParam } = require('../validations/quizValidation');


//Controller
const quizController = require('../controllers/quizController');


//Quiz details
router.get('/:id',
    idParamValidator(paramSchema),
    quizController.getQuizDetails);

//Update quiz admin only access
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(quizSchema),
    quizController.updateQuiz);

//Delete quiz admin only access
router.delete('/:id',
    idParamValidator(paramSchema),
    quizController.deleteQuiz);


//Add question to Quiz
router.post('/:id/questions',
    idParamValidator(paramSchema),
    bodyValidator(questionSchema),
    quizController.addQuizQuestion);


//Start quiz attempts
router.post('/:id/attempts',
    idParamValidator(paramSchema),
    bodyValidator(learnerParam),
    quizController.startQuizAttempt);

//Get learner attempts
router.get('/:id/attempts/:learnerId',
    idParamValidator(paramSchema),
    idParamValidator(learnerParam),
    quizController.getlearnerAttempts);


module.exports = router;