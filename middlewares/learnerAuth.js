const { userAuth } = require('./userAuth');
const user = require('../models/user');
const { tryCatch } = require('../utils/tryCatch');


const learnerAuth = tryCatch(async (req, res, next) => {
    const match = userAuth(req, res, next);
    const [userData] = await user.singleUser(match.id);
    if(!userData)
        return next({ statusCode: 401, message: 'User does not exist' });

    req.user = userData;
    const learner = req.user;
    
    if(learner.role === 'learner')
        return next();
    else
        return next({ statusCode: 401, message: 'You not authorized learner' });
})

module.exports = {
    learnerAuth
}