const Joi = require('joi');

const registrationSchema = Joi.object({
    firstName: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'string.min': 'First name should at least 3 characters',
        'string.max': 'First name should be less than 30 characters',
        'string.empty': 'First name must not be empty',
        'any.required': 'First name is required',
    }),
    lastName: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'string.min': 'Last name should at least 3 characters',
        'string.max': 'Last name should be less than 30 characters',
        'string.empty': 'Last name must not be empty',
        'any.required': 'Last name is required',
    }),
    email: Joi.string()
    .email()
    .required()
    .messages({
        'string.email': 'Email type only',
        'any.required': 'Email is required',
    }),
    password: Joi.string()
    .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
    .min(6)
    .max(30)
    .required()
    .messages({
        'string.min': 'Password should be at least 6 characters',
        'string.max': 'Password should be less than 30 characters',
        'any.required': 'Password is required',
        'string.pattern.base': 'Password should only contain alphabets and Nnumbers'
    }),
    role: Joi.string()
    .valid('learner', 'tutor', 'admin')
    .required()
    .messages({
        'string.email': 'Email type only',
        'any.required': 'Email is required',
        'any.only': 'You provided an invalid request type account'
    }),
});


const loginSchema = Joi.object({
    email: Joi.string()
    .email()
    .required()
    .messages({
        'string.email': 'Email type only',
        'any.required': 'Email is required',
    }),
    password: Joi.string()
    .required()
    .messages({
        'any.required': 'Password is required',
    })
});

const userSchema = Joi.object({
    firstName: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'string.min': 'First name should at least 3 characters',
        'string.max': 'First name should be less than 30 characters',
        'string.empty': 'First name must not be empty',
        'any.required': 'First name is required',
    }),
    lastName: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .empty('')
    .required()
    .messages({
        'string.min': 'Last name should at least 3 characters',
        'string.max': 'Last name should be less than 30 characters',
        'string.empty': 'Last name must not be empty',
        'any.required': 'Last name is required',
    }),
    email: Joi.string()
    .email()
    .required()
    .messages({
        'string.email': 'Email type only',
        'any.required': 'Email is required',
    })
});

module.exports = {
    registrationSchema,
    loginSchema,
    userSchema
}