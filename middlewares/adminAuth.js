const { userAuth } = require('./userAuth');


const adminAuth = async (err, req, res, next) => {
    const checkUser = userAuth(err, req, res, next);
    if(checkUser.role === 'admin')
        next()
    else
        return err({ statusCode: 401, message: 'You not authorized admin' });
}