const express = require('express');
const router = express.Router();
const { learnerAuth } = require('../middlewares/learnerAuth');

//Joi schema
const { registrationSchema, loginSchema } = require('../validations/users');
//Joi validator Schema
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');

//Controller
const authController = require('../controllers/authController');

//Register (learner/tutor/admin)
router.post('/register',
    bodyValidator(registrationSchema),
    authController.registerUser);

//Login all type of users
router.post('/login',
    bodyValidator(loginSchema),
    authController.loginUser);
    
//User logout
router.post('/logout', learnerAuth, authController.logoutUser);
//Refresh token API when the accesstoken expired
router.post('/refresh', authController.refreshToken);
//Request reset link
router.post('/forgot-password', authController.forgotPassword);
//Reset password
router.post('/reset-password', authController.resetPassword);




module.exports = router