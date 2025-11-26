const { usersList, singleUser, updateUser, removeUser } = require('../models/user');
const { tryCatch } = require('../utils/tryCatch');


const allUsers = tryCatch(async (req, res, next) => {
    const users = await usersList();
    console.log(users)
    if(!users.length)
        return next({ statusCode: 404, message: 'No users has registered yet' });

    res.status(200).json({
        success: true,
        usersLength: users.length,
        users: users
    });
});

const oneUser = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const user = await singleUser(id);
    if(!user)
        return next({ statusCode: 404, message: 'User does not exist' });

    res.status(200).json({
        success: true,
        user: user
    });
});

const userUpdate = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const { firstName, lastName, email } = req.body;
    const update = await updateUser(firstname, lastname, email, id);
    if(!update)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(201).json({
        success: true,
        message: 'User info successfully been updated'
    });
});

const deleteUser = tryCatch(async (req, res, next) => {
    const { id } = req.params;
    const user = await removeUser(id);
    if(!user)
        return next({ statusCode: 400, message: 'Bad request, please try again later' });

    res.status(200).json({
        success: true,
        message: 'User successfully been deleted'
    });
});

module.exports = {
    allUsers,
    oneUser,
    userUpdate,
    deleteUser
}