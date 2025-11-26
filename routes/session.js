const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { attendanceSchema } = require('../validations/sessionValidation');

//Controller
const sessionController = require('../controllers/sessionController');

//Record attendence in class session
router.post('/:id/attendance',
    idParamValidator(paramSchema),
    bodyValidator(attendanceSchema),
    sessionController.recordAttendance);


//List attendance for each session
router.get('/:id/attendance',
    idParamValidator(paramSchema),
    sessionController.listAttendance);



module.exports = router;