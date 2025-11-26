const express = require('express');
const router = express.Router();

//Joi middleware validator
const { bodyValidator, idParamValidator } = require('../middlewares/bodyValidator');
//Joi schema objects
const { paramSchema } = require('../validations/globalParamValidator');
const { userSchema } = require('../validations/users');


//Controller
const userController = require('../controllers/userController');



//List all users admin access
router.get('/', userController.allUsers);

//Get single user
router.get('/:id',
    idParamValidator(paramSchema),
    userController.oneUser);

//Update single user Info
router.put('/:id',
    idParamValidator(paramSchema),
    bodyValidator(userSchema),
    userController.userUpdate);

//Delete user
router.delete('/:id',
    idParamValidator(paramSchema),
    userController.deleteUser);


module.exports = router