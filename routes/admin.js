const express = require('express');
const router = express.Router();

//Global params validator
const { idParamvalidator } = require('../validations/globalParamValidator');

//Controller
const adminController = require('../controllers/adminController');



//List users
router.get('/users', adminController.usersList);
//Pending tutor approvals
router.get('/tutors', adminController.getPendingTutors);
//Approve tutor
router.patch('/tutors/:id/approve', adminController.approveTutor);
//Reject tutor
router.patch('/tutors/:id/reject',  adminController.rejectTutor);
//View all payments
router.get('/payments', adminController.viewAllPayments);
//Delete user
router.delete('/users/:id', adminController.removeUser);
//Remove class
router.delete('/classes/:id', adminController.removeClass);


module.exports = router;