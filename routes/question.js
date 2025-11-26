const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { questionSchema, choiceSchema } = require('../validations/questionValidation');


//Controller
const questionController = require('../controllers/questionController');


//Update quiz question only admin access
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(questionSchema),
    questionController.updateQuestion);

//Delete quiz question only admin access
router.delete('/:id',
    idParamValidator(paramSchema),
    questionController.deleteQuestion);

//Add choices
router.post('/:id/choices',
    idParamValidator(paramSchema),
    bodyValidator(choiceSchema),
    questionController.addChoice);



module.exports = router;