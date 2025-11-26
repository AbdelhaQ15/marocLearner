const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');

//Controller
const notificationController = require('../controllers/notificationController');


//User notifications
router.get('/', notificationController.userNotifications);

//Mark as read notification
router.patch('/:id/read',
    idParamValidator(paramSchema),
    notificationController.markRead);

//Delete notification
router.delete('/:id',
    idParamValidator(paramSchema),
    notificationController.removeNotification);


module.exports = router;