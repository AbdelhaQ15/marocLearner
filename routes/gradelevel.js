const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { gradelevelSchema } = require('../validations/gradeLevelValidation');


//Controller
const gradeController = require('../controllers/gradeController');

//List grade levels
router.get('/', gradeController.getGrade);

//Add grade level only by admin
router.post('/',
    bodyValidator(gradelevelSchema),
    gradeController.addGrade);

//Updated grade level only by admin
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(gradelevelSchema),
    gradeController.putGrade);

//Delete grade level only by admin
router.delete('/:id',
    idParamValidator(paramSchema),
    gradeController.deleteGrade);


module.exports = router;