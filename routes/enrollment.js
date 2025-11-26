const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { enrollStatusSchema, paymentSchema } = require('../validations/enrollmentValidation');


//Controller
const enrollmentController = require('../controllers/enrollementController');


//Update enrollment status
router.patch('/:id/update',
    idParamValidator(paramSchema),
    bodyValidator(enrollStatusSchema),
    enrollmentController.updateStatus);

//Record payments
router.post('/:id/payments',
    idParamValidator(paramSchema),
    bodyValidator(paymentSchema),
    enrollmentController.createPayment);

//Cancel enrollment
router.patch('/:id/cancel',
    idParamValidator(paramSchema),
    enrollmentController.cancelEnrollment);

//Active enrollment status (means we got the payment and the enrollment is active)
router.patch('/:id/active',
    idParamValidator(paramSchema),
    enrollmentController.activeEnrollment);




module.exports = router;