const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { choiceSchema } = require('../validations/choiceValidation');


//Controller
const choiceController = require('../controllers/choiceController');

//Update choice only admin access
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(choiceSchema),
    choiceController.updateChoice);

    
//Delete choice only admin access
router.delete('/:id',
    idParamValidator(paramSchema),
    choiceController.deleteChoice);





module.exports = router;