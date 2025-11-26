const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { subjectSchema } = require('../validations/subjectValidation');


//Controller
const subjectController = require('../controllers/subjectController');

//Get subject List
router.get('/', subjectController.getSubjects);

//Add subject admin only access
router.post('/',
    bodyValidator(subjectSchema),
    subjectController.addSubject);

//Update subject admin only access
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(subjectSchema),
    subjectController.updateSubject);

//Delete subject admin only access
router.delete('/:id',
    idParamValidator(paramSchema),
    subjectController.deleteSubject);


module.exports = router;