const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { attendanceSchema } = require('../validations/attendanceValidation');


//Controller
const attendanceController = require('../controllers/attendanceController');

//Update attendance record
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(attendanceSchema),
    attendanceController.updateAttendance);


module.exports = router;