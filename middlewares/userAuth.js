const { checkToken } = require('../utils/jsonwebtoken');

const userAuth = (req, res, next) => {
    const authorization = req.headers.authorization;
    if(!authorization)
        return next({ statusCode: 401, message: 'No token was provided' })
    const token = authorization.split(' ')[1];
    if(!token)
        return next({ statusCode: 401, message: 'Token does not exist' });

    const match = checkToken(token, process.env.ACCESS_SECRET_KEY);
    
    if(!match)
        return next({ statusCode: 401, message: 'Wrong token' });
            
    
    return match

};

module.exports = {
    userAuth
}
