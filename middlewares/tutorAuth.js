const { userAuth } = require('./userAuth');


const tutorAuth = async (err, req, res, next) => {
    const checkUser = userAuth(err, req, res, next);
    if(checkUser.role === 'tutor')
        next()
    else
        return err({ statusCode: 401, message: 'You not authorized tutor' });
}