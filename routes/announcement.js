const express = require('express');
const router = express.Router();

//Joi middleware validator
const { idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator')


//Controller
const announcementController = require('../controllers/announcementController');


//Delete announcement
router.delete('/:id',
    idParamValidator(paramSchema),
    announcementController.removeAnnouncement);


module.exports = router;