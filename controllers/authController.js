const { newUser, checkEmail } = require('../models/auth');
const { hashPassword, comparePassword } = require('../utils/bcrypt');
const jwt = require('../utils/jsonwebtoken');
const { tryCatch } = require('../utils/tryCatch');
const auth = require('../models/auth');




const registerUser = tryCatch(async (req, res, next) => {
    const { firstname, lastname, email, password, role } = req.body;
    const hashedPassword = await hashPassword(password);
    const user = await newUser(firstname, lastname, email, hashedPassword, role);
    console.log(user)
    if(!user)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'You`ve successfully registered'
    });
});

const loginUser = tryCatch(async (req, res, next) => {
    const { email, password } = req.body;
    const [user] = await checkEmail(email);
    if(!user)
        return next({ statusCode: 401, message: 'Email does not exist' });

    const match = await comparePassword(password, user.hash_password);
    if(!match)
        return next({ statusCode: 401, message: 'Incorrect password' });

    const accesstoken = jwt.createToken(
        user.user_id,
        process.env.ACCESS_SECRET_KEY,
        '15m'
    );

    const refreshtoken = jwt.createToken(
        user.user_id,
        process.env.ACCESS_SECRET_KEY,
        '7d'
    );


    
    await auth.saveRefreshToken(user.user_id, refreshtoken);

    res.cookie(
        'refreshtoken',
        refreshtoken,
        {
            path: '/refresh_token',
            httpOnly: true
        }
    )
    
    res.status(200).json({
        success: true,
        message: 'You successfully logged in',
        accesstoken: accesstoken
    });


});

const logoutUser = async (req, res, next) => {
    const { user_id } = req.user;
    res.clearCookie('refreshtoken');
    await auth.removeRefreshToken(user_id);

    res.status(200).json({
        success: true,
        message: 'User logged out successfully'
    });
}

const refreshToken = async (req, res, next) => {

}

const forgotPassword = async (req, res, next) => {

}

const resetPassword = async (req, res, next) => {
    
}


module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    refreshToken,
    forgotPassword,
    resetPassword
}