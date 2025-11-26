const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');

//Controller
const paymentController = require('../controllers/paymentController');


//GET payment details
router.get('/:id/',
    idParamValidator(paramSchema),
    paymentController.paymentDetails);

//UPDATE payment status to confirmed
router.patch('/:id/cofirmed',
    idParamValidator(paramSchema),
    paymentController.confirmedPayments);

//UPDATE payment status to failed
router.patch('/:id/failed',
    idParamValidator(paramSchema),
    paymentController.failedPayment);

//List all payments (admin only)
router.get('/', paymentController.paymentList);


module.exports = router;